import { LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { ADMIN_MENU, DROPSHIPPER_MENU, SELLER_MENU } from "../../lib/constants";

function DashboardSidebar() {
  const { profile, logout } = useAuth();
  const menu =
    profile?.role === "seller"
      ? SELLER_MENU
      : profile?.role === "admin"
        ? ADMIN_MENU
        : DROPSHIPPER_MENU;

  return (
    <aside className="surface-card h-fit p-5">
      <div className="rounded-3xl bg-brand-ink p-5 text-white">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-200">Workspace</p>
        <h2 className="mt-3 font-display text-2xl font-bold">{profile?.name || "ZenixKart"}</h2>
        <p className="mt-2 text-sm text-slate-200">
          {profile?.role === "seller"
            ? "Manage catalog, fulfilment, and payouts."
            : profile?.role === "admin"
              ? "Review platform activity and keep operations scalable."
              : "Curate products, share links, and track commissions."}
        </p>
      </div>

      <div className="mt-5 space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                isActive ? "bg-blue-50 text-brand-cobalt" : "text-slate-600 hover:bg-slate-50"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      <button
        onClick={logout}
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600"
      >
        <LogOut size={16} />
        Logout
      </button>
    </aside>
  );
}

export default DashboardSidebar;
