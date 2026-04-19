export const USER_ROLES = {
  CUSTOMER: "customer",
  SELLER: "seller",
  DROPSHIPPER: "dropshipper",
  ADMIN: "admin",
};

export const ORDER_STATUSES = ["pending", "packed", "shipped", "delivered"];

export const STORE_CATEGORIES = [
  "For you",
  "Fashion",
  "Electronics",
  "Mobiles",
  "Home",
  "Appliances",
  "Toys",
  "Books",
  "Food",
];

export const SELLER_MENU = [
  { label: "Dashboard", path: "/seller/dashboard" },
  { label: "Add Product", path: "/seller/add-product" },
  { label: "My Listing", path: "/seller/products" },
  { label: "Manage Orders", path: "/seller/orders" },
];

export const DROPSHIPPER_MENU = [
  { label: "Dashboard", path: "/dropshipper/dashboard" },
  { label: "Add Product", path: "/dropshipper/add-product" },
  { label: "My Listing", path: "/dropshipper/products" },
  { label: "Manage Orders", path: "/dropshipper/orders" },
];

export const ADMIN_MENU = [
  { label: "Orders", path: "/admin/dashboard?tab=orders" },
  { label: "Seller", path: "/admin/dashboard?tab=sellers" },
  { label: "Dropshipper", path: "/admin/dashboard?tab=dropshippers" },
];
