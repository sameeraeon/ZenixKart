import { MessageCircle, Package, Settings, ShoppingBag, Star, Store, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

function AccountPage() {
  return (
    <div className="space-y-5 pb-28">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-stone-950">Account</h1>
        <a
          className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-700"
          href="https://wa.me/916006775546"
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} />
          Contact Us
        </a>
      </div>

      <div className="text-center">
        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-[2rem] bg-amber-50 shadow-soft">
          <UserRound size={44} className="text-emerald-800" />
        </div>
        <h2 className="mt-5 font-display text-4xl font-bold text-emerald-900">Welcome to ZenixKart</h2>
        <p className="mt-2 text-lg text-stone-500">Manage your shopping and partnerships</p>
      </div>

      <Link className="flex items-center gap-4 rounded-[2rem] bg-amber-50 px-5 py-5 shadow-soft" to="/account/orders">
        <div className="flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-emerald-50 text-emerald-700">
          <Package size={28} />
        </div>
        <div>
          <p className="text-2xl font-bold text-emerald-900">My Orders</p>
          <p className="mt-1 text-base text-stone-500">Track and manage your purchases</p>
        </div>
      </Link>

      <div>
        <h3 className="mb-4 text-2xl font-bold text-stone-950">Partner Portals</h3>
        <div className="space-y-4">
          <Link className="flex items-center gap-4 rounded-[2rem] bg-amber-50 px-5 py-5 shadow-soft" to="/seller/auth">
            <div className="flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-emerald-50 text-emerald-700">
              <Store size={28} />
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-900">Seller Portal</p>
              <p className="mt-1 text-base text-stone-500">List and sell your own products</p>
            </div>
          </Link>
          <Link className="flex items-center gap-4 rounded-[2rem] bg-amber-50 px-5 py-5 shadow-soft" to="/dropshipper/auth">
            <div className="flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-emerald-50 text-emerald-700">
              <Star size={28} />
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-900">Dropshipper Portal</p>
              <p className="mt-1 text-base text-stone-500">Sell existing products as a partner</p>
            </div>
          </Link>
        </div>
      </div>

      <Link className="flex items-center justify-center gap-3 rounded-[2rem] bg-emerald-950 px-6 py-6 text-2xl font-bold text-white shadow-soft" to="/admin/dashboard">
        <Settings size={28} />
        Admin Portal
      </Link>
    </div>
  );
}

export default AccountPage;
