import { ShoppingBasket, Trash2 } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { formatCurrency } from "../lib/helpers";

function CartPage() {
  const { cartItems, subtotal, updateQuantity, removeFromCart, referenceMeta } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  if (!cartItems.length) {
    return (
      <div className="section-shell flex min-h-[420px] flex-col items-center justify-center text-center">
        <div className="relative">
          <div className="flex h-36 w-36 items-center justify-center rounded-full bg-amber-50">
            <ShoppingBasket size={64} className="animate-bounce text-amber-500" />
          </div>
          <span className="absolute -right-2 top-2 h-5 w-5 rounded-full bg-amber-300 animate-ping" />
        </div>
        <h2 className="mt-8 font-display text-4xl font-extrabold text-stone-950">Your cart is empty</h2>
        <p className="mt-4 max-w-lg text-lg text-stone-500">Fill your basket with products you love and come back here to checkout.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="surface-card flex flex-col gap-4 p-4 sm:flex-row">
            <img
              src={item.images?.[0] || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"}
              alt={item.name}
              className="h-32 w-full rounded-3xl object-cover sm:w-32"
            />
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{item.category}</p>
                </div>
                <button className="text-slate-400" onClick={() => removeFromCart(item.id)}>
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xl font-extrabold">{formatCurrency(item.price)}</p>
                <div className="flex items-center gap-3 rounded-full border border-slate-200 px-3 py-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span className="font-semibold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <aside className="surface-card h-fit p-6">
        <h2 className="font-display text-2xl font-bold">Checkout</h2>
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Subtotal</span>
            <span className="font-semibold">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Delivery</span>
            <span className="font-semibold">Seller managed</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Referral</span>
            <span className="font-semibold">{referenceMeta?.ref || "Direct"}</span>
          </div>
        </div>

        <button className="primary-btn mt-6 w-full" onClick={() => navigate("/checkout", { state: { from: location.pathname } })}>
          Proceed to Checkout
        </button>
      </aside>
    </div>
  );
}

export default CartPage;
