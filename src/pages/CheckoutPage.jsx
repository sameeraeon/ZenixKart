import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { createOrder } from "../lib/firestore";
import { formatCurrency } from "../lib/helpers";

function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, subtotal, referenceMeta, clearCart } = useCart();
  const directItems = location.state?.items || [];
  const items = useMemo(() => (directItems.length ? directItems : cartItems), [directItems, cartItems]);
  const total = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity || 1), 0),
    [items]
  );
  const [placing, setPlacing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [placedOrderIds, setPlacedOrderIds] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMode: "cod",
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setPlacing(true);
    try {
      const createdOrders = await createOrder({
        user: null,
        cartItems: items.map((item) => ({ ...item, quantity: item.quantity || 1 })),
        referenceMeta,
        customerProfile: null,
        checkoutDetails: form,
      });
      const existing = JSON.parse(localStorage.getItem("zenixkart_customer_orders") || "[]");
      localStorage.setItem(
        "zenixkart_customer_orders",
        JSON.stringify([...createdOrders, ...existing].slice(0, 20))
      );
      if (!directItems.length) {
        clearCart();
      }
      setPlacedOrderIds(createdOrders.map((item) => item.id));
      setShowSuccess(true);
    } finally {
      setPlacing(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <form className="section-shell space-y-6" onSubmit={handleSubmit}>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-600">Place order</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-stone-950">Complete your order details</h1>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {[
            ["name", "Name"],
            ["phone", "Phone Number"],
            ["address", "Address"],
            ["city", "City"],
            ["state", "State"],
            ["pincode", "Pincode"],
          ].map(([key, label]) => (
            <label key={key} className={key === "address" ? "md:col-span-2" : ""}>
              <span className="mb-2 block text-sm font-semibold text-stone-600">{label}</span>
              {key === "address" ? (
                <textarea
                  className="field min-h-28"
                  required
                  value={form[key]}
                  onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                />
              ) : (
                <input
                  className="field"
                  required
                  value={form[key]}
                  onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                />
              )}
            </label>
          ))}
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-stone-600">Payment mode</p>
          <label className="block cursor-pointer rounded-[1.4rem] border border-amber-400 bg-amber-50 p-4 text-sm font-semibold">
            <input className="sr-only" type="radio" checked readOnly />
            Cash on Delivery
          </label>
        </div>

        <button className="primary-btn" disabled={placing}>
          {placing ? "Placing order..." : "Confirm Order"}
        </button>
      </form>

      <aside className="section-shell h-fit">
        <h2 className="font-display text-2xl font-bold text-stone-950">Order summary</h2>
        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-3 rounded-[1.5rem] bg-stone-50 p-3">
              <img src={item.images?.[0]} alt={item.name} className="h-20 w-20 rounded-[1rem] object-cover" />
              <div className="flex-1">
                <p className="font-semibold text-stone-900">{item.name}</p>
                <p className="mt-1 text-sm text-stone-500">Qty {item.quantity || 1}</p>
                <p className="mt-2 font-bold text-stone-950">{formatCurrency(item.price)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-5">
          <span className="text-stone-500">Total</span>
          <span className="text-2xl font-extrabold text-stone-950">{formatCurrency(directItems.length ? total : subtotal || total)}</span>
        </div>
      </aside>

      {showSuccess && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-[2rem] bg-white p-6 text-center shadow-soft">
            <div className="text-5xl">🎉 ✨ 🎊</div>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-stone-950">Order placed successfully</h2>
            <p className="mt-3 text-stone-500">Your order has been placed with Cash on Delivery.</p>
            <button
              className="primary-btn mt-6"
              onClick={() => navigate("/account/orders", { state: { success: true, orderIds: placedOrderIds } })}
            >
              Track Orders
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CheckoutPage;
