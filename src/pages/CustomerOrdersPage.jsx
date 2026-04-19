import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import EmptyState from "../components/shared/EmptyState";
import { formatCurrency } from "../lib/helpers";

function CustomerOrdersPage() {
  const location = useLocation();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("zenixkart_customer_orders") || "[]");
    setOrders(saved);
  }, []);

  return (
    <div className="space-y-6 pb-28">
      <section className="section-shell">
        <h1 className="font-display text-4xl font-extrabold text-stone-950">My Orders</h1>
        {location.state?.success && (
          <p className="mt-4 rounded-[1.2rem] bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            Order placed successfully.
          </p>
        )}
      </section>

      {orders.length ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="section-shell">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.16em] text-amber-600">Order #{order.id.slice(0, 6)}</p>
                  <h2 className="mt-2 text-2xl font-bold text-stone-950 capitalize">{order.status}</h2>
                </div>
                <p className="text-2xl font-extrabold text-stone-950">{formatCurrency(order.amount)}</p>
              </div>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                <div className="rounded-[1.5rem] bg-stone-50 p-4">
                  <p className="font-semibold text-stone-900">Delivery Address</p>
                  <p className="mt-2 text-stone-500">
                    {order.shippingAddress}, {order.city}, {order.state} - {order.pincode}
                  </p>
                </div>
                <div className="rounded-[1.5rem] bg-stone-50 p-4">
                  <p className="font-semibold text-stone-900">Payment</p>
                  <p className="mt-2 text-stone-500 uppercase">{order.paymentMode}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState title="No orders yet" description="Products you order will appear here for tracking." />
      )}
    </div>
  );
}

export default CustomerOrdersPage;
