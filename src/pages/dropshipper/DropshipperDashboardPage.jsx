import { ClipboardList, DollarSign, LogOut, Plus, Star, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { getEarningsByField, getOrdersByField, getProductsByOwner } from "../../lib/firestore";
import { formatCurrency } from "../../lib/helpers";

function DropshipperDashboardPage() {
  const { currentUser, profile, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [earnings, setEarnings] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    getProductsByOwner(currentUser.uid, "dropshipper").then(setProducts);
    getOrdersByField("dropshipperId", currentUser.uid).then(setOrders);
    getEarningsByField("dropshipperId", currentUser.uid).then(setEarnings);
  }, [currentUser]);

  const revenue = earnings.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <div className="space-y-6 pb-28">
      <div className="rounded-b-[2.5rem] bg-emerald-950 px-5 pb-8 pt-6 text-white shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-white/70">Welcome back</p>
            <h1 className="mt-2 font-display text-4xl font-extrabold">Dropshipper Dashboard</h1>
            <p className="mt-2 text-base text-white/70">{profile?.email || profile?.storeName || profile?.name}</p>
          </div>
          <button className="rounded-full bg-white/15 px-5 py-3 text-sm font-semibold" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: ClipboardList, value: products.length, label: "Products", tone: "bg-emerald-100" },
          { icon: Truck, value: orders.length, label: "Orders", tone: "bg-sky-100" },
          { icon: DollarSign, value: formatCurrency(revenue), label: "Revenue", tone: "bg-amber-50" },
          { icon: Star, value: "-", label: "Rating", tone: "bg-orange-50" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className={`rounded-[2rem] ${item.tone} p-6 shadow-soft`}>
              <Icon size={28} className="text-amber-500" />
              <p className="mt-6 text-5xl font-extrabold text-stone-950">{item.value}</p>
              <p className="mt-3 text-xl text-stone-500">{item.label}</p>
            </div>
          );
        })}
      </div>

      <div>
        <h2 className="mb-4 text-2xl font-extrabold text-stone-950">Quick Actions</h2>
        <div className="space-y-4">
          {[
            { icon: Plus, title: "Add Product", subtitle: "List a new product", to: "/dropshipper/add-product" },
            { icon: ClipboardList, title: "My Listings", subtitle: "View and manage products", to: "/dropshipper/products" },
            { icon: Truck, title: "Manage Orders", subtitle: "View customer orders", to: "/dropshipper/orders" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.title} className="flex items-center gap-4 rounded-[2rem] bg-white px-5 py-5 shadow-soft" to={item.to}>
                <Icon size={34} className="text-stone-500" />
                <div className="flex-1">
                  <p className="text-2xl font-bold text-stone-950">{item.title}</p>
                  <p className="mt-1 text-lg text-stone-500">{item.subtitle}</p>
                </div>
                <span className="text-3xl text-stone-400">›</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default DropshipperDashboardPage;
