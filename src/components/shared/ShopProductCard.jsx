import { Link } from "react-router-dom";
import { formatCurrency } from "../../lib/helpers";

function ShopProductCard({ product }) {
  const comparePrice = Math.round(Number(product.price || 0) * 1.5);

  return (
    <Link
      to={`/product/${product.id}`}
      className="flex h-full flex-col overflow-hidden rounded-[1.7rem] bg-amber-50 shadow-soft transition hover:-translate-y-1"
    >
      <div className="relative aspect-[4/4.6] overflow-hidden bg-amber-100">
        <img
          src={product.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-2 p-3">
        <div>
          <h3 className="line-clamp-2 text-[1.08rem] font-bold leading-6 text-stone-950">{product.name}</h3>
          <p className="mt-3 text-sm text-stone-400">{product.category}</p>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <p className="text-[1.9rem] font-extrabold text-emerald-700">{formatCurrency(product.price)}</p>
          <p className="pb-1 text-sm text-stone-400 line-through">{formatCurrency(comparePrice)}</p>
        </div>
      </div>
    </Link>
  );
}

export default ShopProductCard;
