import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getAdminConfigPassword, getAllOrders, getUsersByRole, removeCollectionDocument, updateUserProfile } from "../../lib/firestore";
import { formatCurrency } from "../../lib/helpers";

function AdminDashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [orders, setOrders] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [dropshippers, setDropshippers] = useState([]);
  const [allowed, setAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [founderPassword, setFounderPassword] = useState(import.meta.env.VITE_FOUNDER_PORTAL_PASSWORD || "admin123");
  const tab = searchParams.get("tab") || "orders";

  useEffect(() => {
    getAdminConfigPassword().then((value) => {
      if (value) {
        setFounderPassword(value);
      }
    });
  }, []);

  useEffect(() => {
    if (!allowed) return;
    Promise.all([getAllOrders(), getUsersByRole("seller"), getUsersByRole("dropshipper")]).then(
      ([orderItems, sellerItems, dropshipperItems]) => {
        setOrders(orderItems);
        setSellers(sellerItems);
        setDropshippers(dropshipperItems);
      }
    );
  }, [allowed]);

  const stats = useMemo(
    () => ({
      orders: orders.length,
      sellers: sellers.length,
      dropshippers: dropshippers.length,
    }),
    [orders, sellers, dropshippers]
  );

  function unlock() {
    if (password !== founderPassword) {
      setError("Incorrect founder password.");
      return;
    }
    setError("");
    setAllowed(true);
  }

  async function removeItem(collectionName, id, setter) {
    await removeCollectionDocument(collectionName, id);
    setter((current) => current.filter((item) => item.id !== id));
  }

  async function togglePlan(user) {
    const nextPlan = user.planType === "premium" ? "free" : "premium";
    const expiryDate =
      nextPlan === "premium"
        ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
        : "";
    await updateUserProfile(user.id, { planType: nextPlan, planExpiry: expiryDate });
    setDropshippers((current) =>
      current.map((item) => (item.id === user.id ? { ...item, planType: nextPlan, planExpiry: expiryDate } : item))
    );
  }

  if (!allowed) {
    return (
      <div className="shell-container py-12">
        <div className="mx-auto max-w-md rounded-[2rem] border border-stone-200 bg-white p-6 shadow-soft">
          <h1 className="font-display text-3xl font-extrabold text-stone-950">Founder Portal</h1>
          <p className="mt-3 text-stone-500">Enter founder password to access orders, sellers, and dropshippers.</p>
          <input className="field mt-5" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}
          <button className="primary-btn mt-5" onClick={unlock}>
            Unlock
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="shell-container space-y-6 py-8 pb-28">
      <section className="section-shell">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-600">Founder Portal</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-stone-950">Admin overview</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.5rem] bg-stone-50 p-5">
            <p className="text-sm text-stone-500">Orders</p>
            <p className="mt-2 text-3xl font-extrabold text-stone-950">{stats.orders}</p>
          </div>
          <div className="rounded-[1.5rem] bg-stone-50 p-5">
            <p className="text-sm text-stone-500">Sellers</p>
            <p className="mt-2 text-3xl font-extrabold text-stone-950">{stats.sellers}</p>
          </div>
          <div className="rounded-[1.5rem] bg-stone-50 p-5">
            <p className="text-sm text-stone-500">Dropshippers</p>
            <p className="mt-2 text-3xl font-extrabold text-stone-950">{stats.dropshippers}</p>
          </div>
        </div>
      </section>

      <div className="flex gap-3 overflow-x-auto">
        {[
          ["orders", "Orders"],
          ["sellers", "Seller"],
          ["dropshippers", "Dropshipper"],
        ].map(([value, label]) => (
          <button
            key={value}
            className={`rounded-full px-5 py-3 text-sm font-semibold ${tab === value ? "bg-stone-950 text-white" : "bg-stone-100 text-stone-600"}`}
            onClick={() => setSearchParams({ tab: value })}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "orders" && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="section-shell">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.16em] text-amber-600">Order #{order.id.slice(0, 6)}</p>
                  <p className="font-semibold text-stone-950">{order.customerName}</p>
                  <p className="text-stone-500">{order.customerPhone}</p>
                  <p className="text-stone-500">
                    {order.shippingAddress}, {order.city}, {order.state} - {order.pincode}
                  </p>
                  <p className="text-stone-500">Seller: {order.sellerName || "N/A"} ({order.sellerPhone || "N/A"})</p>
                  <p className="text-stone-500">
                    Dropshipper: {order.dropshipperName || "N/A"} ({order.dropshipperPhone || "N/A"})
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-extrabold text-stone-950">{formatCurrency(order.amount)}</p>
                  <button className="mt-4 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600" onClick={() => removeItem("orders", order.id, setOrders)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "sellers" && (
        <div className="space-y-4">
          {sellers.map((seller) => (
            <div key={seller.id} className="section-shell flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <p className="font-display text-2xl font-bold text-stone-950">{seller.name}</p>
                <p className="text-stone-500">Store: {seller.storeName}</p>
                <p className="text-stone-500">Phone: {seller.phone}</p>
                <p className="text-stone-500">Email: {seller.email}</p>
                <p className="text-stone-500">Categories: {(seller.categories || []).join(", ")}</p>
              </div>
              <button className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600" onClick={() => removeItem("users", seller.id, setSellers)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "dropshippers" && (
        <div className="space-y-4">
          {dropshippers.map((dropshipper) => (
            <div key={dropshipper.id} className="section-shell flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <p className="font-display text-2xl font-bold text-stone-950">{dropshipper.name}</p>
                <p className="text-stone-500">Store: {dropshipper.storeName}</p>
                <p className="text-stone-500">Phone: {dropshipper.phone}</p>
                <p className="text-stone-500">Supplier: {dropshipper.supplierName}</p>
                <p className="text-stone-500">Supplier Contact: {dropshipper.supplierContact}</p>
                <p className="text-stone-500">Supplier Location: {dropshipper.supplierLocation}</p>
                <p className="text-stone-500">Plan: {dropshipper.planType || "free"} {dropshipper.planExpiry ? `(Expires ${dropshipper.planExpiry})` : ""}</p>
              </div>
              <div className="flex gap-3">
                <button className="rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700" onClick={() => togglePlan(dropshipper)}>
                  {dropshipper.planType === "premium" ? "Switch to Free" : "Switch to Premium"}
                </button>
                <button className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600" onClick={() => removeItem("users", dropshipper.id, setDropshippers)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminDashboardPage;
