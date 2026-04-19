import { Grid2x2, Home, ShoppingCart, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";

function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 z-30 w-full max-w-xl -translate-x-1/2 border-t border-amber-100 bg-amber-50/95 px-3 pb-safe pt-2 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl">
      <div className="grid grid-cols-4 gap-2">
        <NavLink className={({isActive}) => `flex flex-col items-center rounded-2xl py-2 text-xs font-semibold transition ${isActive ? "text-emerald-700" : "text-stone-600"}`} to="/">
          <Home size={18} />
          Home
        </NavLink>
        <NavLink className={({isActive}) => `flex flex-col items-center rounded-2xl py-2 text-xs font-semibold transition ${isActive ? "text-emerald-700" : "text-stone-600"}`} to="/categories">
          <Grid2x2 size={18} />
          Categories
        </NavLink>
        <NavLink className={({isActive}) => `flex flex-col items-center rounded-2xl py-2 text-xs font-semibold transition ${isActive ? "text-emerald-700" : "text-stone-600"}`} to="/cart">
          <ShoppingCart size={18} />
          Cart
        </NavLink>
        <NavLink className={({isActive}) => `flex flex-col items-center rounded-2xl py-2 text-xs font-semibold transition ${isActive ? "text-emerald-700" : "text-stone-600"}`} to="/account">
          <UserRound size={18} />
          Account
        </NavLink>
      </div>
    </nav>
  );
}

export default BottomNav;
