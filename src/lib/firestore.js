import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import { calculateCommission, slugify } from "./helpers";
import { notifyFounderOfOrder, notifyFounderOfRoleSignup } from "./notifications";

function stripUndefinedFields(value) {
  if (Array.isArray(value)) {
    return value.map(stripUndefinedFields);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, item]) => item !== undefined)
        .map(([key, item]) => [key, stripUndefinedFields(item)])
    );
  }

  return value;
}

function sortByCreatedAtDesc(items) {
  return [...items].sort((left, right) => {
    const leftValue = left.createdAt?.seconds || 0;
    const rightValue = right.createdAt?.seconds || 0;
    return rightValue - leftValue;
  });
}

export async function createUserProfile(user, profile) {
  const ref = doc(db, "users", user.uid);
  await setDoc(
    ref,
    stripUndefinedFields({
      id: user.uid,
      email: user.email,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      ...profile,
    }),
    { merge: true }
  );

  if (profile.role === "seller" || profile.role === "dropshipper") {
    notifyFounderOfRoleSignup({
      role: profile.role,
      payload: {
        name: profile.name,
        phone: profile.phone,
        storeName: profile.storeName,
        email: user.email,
        categories: profile.categories,
        supplierName: profile.supplierName,
        supplierContact: profile.supplierContact,
        supplierLocation: profile.supplierLocation,
        planType: profile.planType,
      },
    });
  }
}

export async function getUserProfile(uid) {
  const snapshot = await getDoc(doc(db, "users", uid));
  return snapshot.exists() ? snapshot.data() : null;
}

export async function createProduct(product) {
  const payload = stripUndefinedFields({
    ...product,
    slug: slugify(product.name),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return addDoc(collection(db, "products"), payload);
}

export async function updateProduct(productId, updates) {
  await updateDoc(doc(db, "products", productId), stripUndefinedFields({
    ...updates,
    updatedAt: serverTimestamp(),
  }));
}

export function subscribeToFeaturedProducts(callback) {
  const productsQuery = query(
    collection(db, "products"),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(productsQuery, (snapshot) => {
    callback(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
  });
}

export async function getAllProducts() {
  const productsQuery = query(collection(db, "products"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(productsQuery);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function getProduct(productId) {
  const snapshot = await getDoc(doc(db, "products", productId));
  if (!snapshot.exists()) {
    return null;
  }
  return { id: snapshot.id, ...snapshot.data() };
}

export async function getProductsByOwner(ownerId, ownerRole) {
  const productsQuery = query(
    collection(db, "products"),
    where(ownerRole === "seller" ? "sellerId" : "dropshipperId", "==", ownerId)
  );
  const snapshot = await getDocs(productsQuery);
  return sortByCreatedAtDesc(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
}

export async function getOrdersByField(field, value) {
  const ordersQuery = query(
    collection(db, "orders"),
    where(field, "==", value)
  );
  const snapshot = await getDocs(ordersQuery);
  return sortByCreatedAtDesc(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
}

export async function createOrder({
  user,
  cartItems,
  referenceMeta,
  customerProfile,
  checkoutDetails,
}) {
  const groupedBySeller = cartItems.reduce((accumulator, item) => {
    const key = item.sellerId || "unassigned";
    accumulator[key] = accumulator[key] || [];
    accumulator[key].push(item);
    return accumulator;
  }, {});

  const writes = Object.entries(groupedBySeller).map(async ([sellerId, items]) => {
    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    );
    const dropshipperId = referenceMeta?.dropshipperId || items[0]?.dropshipperId || null;
    const commission = items.reduce((sum, item) => {
      const margin = calculateCommission(item.price, item.supplierPrice || item.basePrice || 0);
      return sum + margin * Number(item.quantity);
    }, 0);

    const sellerProfile =
      sellerId && sellerId !== "unassigned" ? await getUserProfile(sellerId) : null;
    const dropshipperProfile = dropshipperId ? await getUserProfile(dropshipperId) : null;
    const firstItem = items[0] || {};
    const inferredSellerName =
      sellerProfile?.storeName ||
      sellerProfile?.name ||
      firstItem.storeName ||
      firstItem.sellerName ||
      "";
    const inferredSellerPhone = sellerProfile?.phone || firstItem.sellerPhone || "";
    const inferredDropshipperName =
      dropshipperProfile?.storeName ||
      dropshipperProfile?.name ||
      firstItem.storeName ||
      firstItem.dropshipperStoreName ||
      firstItem.dropshipperName ||
      "";
    const inferredDropshipperPhone = dropshipperProfile?.phone || firstItem.dropshipperPhone || "";

    const orderPayload = stripUndefinedFields({
      userId: user?.uid || null,
      customerName: checkoutDetails?.name || customerProfile?.name || user?.displayName || "Customer",
      customerEmail: user?.email || checkoutDetails?.email || "",
      customerPhone: checkoutDetails?.phone || customerProfile?.phone || "",
      sellerId: sellerId === "unassigned" ? null : sellerId,
      sellerName: inferredSellerName,
      sellerPhone: inferredSellerPhone,
      dropshipperId,
      dropshipperName: inferredDropshipperName,
      dropshipperPhone: inferredDropshipperPhone,
      products: items.map((item) => ({
        productId: item.id,
        name: item.name,
        image: item.images?.[0] || "",
        price: item.price,
        quantity: item.quantity,
        supplierPrice: item.supplierPrice || item.basePrice || item.price,
      })),
      amount: subtotal,
      commission,
      status: "pending",
      referralCode: referenceMeta?.ref || null,
      shippingAddress: checkoutDetails?.address || customerProfile?.address || "",
      city: checkoutDetails?.city || "",
      state: checkoutDetails?.state || "",
      pincode: checkoutDetails?.pincode || "",
      paymentMode: checkoutDetails?.paymentMode || "cod",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    const orderRef = await addDoc(collection(db, "orders"), orderPayload);

    if (dropshipperId && commission > 0) {
      await addDoc(collection(db, "earnings"), {
        dropshipperId,
        orderId: orderRef.id,
        sellerId: sellerId === "unassigned" ? null : sellerId,
        amount: commission,
        createdAt: serverTimestamp(),
      });
    }

    notifyFounderOfOrder({
      orderId: orderRef.id,
      customerName: checkoutDetails?.name || customerProfile?.name || user?.displayName || "Customer",
      customerPhone: checkoutDetails?.phone || customerProfile?.phone || "",
      address: checkoutDetails?.address || customerProfile?.address || "",
      city: checkoutDetails?.city || "",
      state: checkoutDetails?.state || "",
      pincode: checkoutDetails?.pincode || "",
      paymentMode: checkoutDetails?.paymentMode || "cod",
      sellerName: inferredSellerName,
      sellerPhone: inferredSellerPhone,
      dropshipperName: inferredDropshipperName,
      dropshipperPhone: inferredDropshipperPhone,
    });

    return {
      id: orderRef.id,
      ...orderPayload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  });

  return Promise.all(writes);
}

export async function updateOrderStatus(orderId, status) {
  await updateDoc(doc(db, "orders", orderId), stripUndefinedFields({
    status,
    updatedAt: serverTimestamp(),
  }));
}

export async function getEarningsByField(field, value) {
  const earningsQuery = query(
    collection(db, "earnings"),
    where(field, "==", value),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(earningsQuery);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function getCustomerOrders(uid) {
  const ordersQuery = query(collection(db, "orders"), where("userId", "==", uid));
  const snapshot = await getDocs(ordersQuery);
  return sortByCreatedAtDesc(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
}

export async function createReview(review) {
  await addDoc(collection(db, "reviews"), stripUndefinedFields({
    ...review,
    createdAt: serverTimestamp(),
  }));
}

export async function getReviewsByProduct(productId) {
  const reviewsQuery = query(collection(db, "reviews"), where("productId", "==", productId));
  const snapshot = await getDocs(reviewsQuery);
  return sortByCreatedAtDesc(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
}

export async function getUsersByRole(role) {
  const usersQuery = query(collection(db, "users"), where("role", "==", role));
  const snapshot = await getDocs(usersQuery);
  return sortByCreatedAtDesc(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
}

export async function getAllOrders() {
  const ordersQuery = query(collection(db, "orders"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(ordersQuery);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function removeCollectionDocument(collectionName, documentId) {
  await deleteDoc(doc(db, collectionName, documentId));
}

export async function updateUserProfile(userId, updates) {
  await updateDoc(doc(db, "users", userId), stripUndefinedFields({
    ...updates,
    updatedAt: serverTimestamp(),
  }));
}

export async function getAdminConfigPassword() {
  const snapshot = await getDoc(doc(db, "config", "admin"));
  if (!snapshot.exists()) {
    return null;
  }
  const data = snapshot.data();
  return data?.password || data?.adminPassword || null;
}
