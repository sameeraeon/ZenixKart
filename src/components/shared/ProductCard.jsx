import { Link } from "react-router-dom";
import { formatCurrency } from "../../lib/helpers";

function ProductCard({ product, badge, footer }) {
  return (
    <article className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-soft">
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-[4/3] overflow-hidden bg-stone-100">
          <img
            src={product.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />
        </div>
      </Link>
      <div className="space-y-3 p-4">
        {badge}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-600">{product.category}</p>
          <Link to={`/product/${product.id}`} className="mt-2 block text-lg font-bold text-brand-ink">
            {product.name}
          </Link>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-extrabold text-brand-ink">{formatCurrency(product.price)}</p>
            {product.supplierPrice && (
              <p className="text-sm text-stone-400">Supplier {formatCurrency(product.supplierPrice)}</p>
            )}
          </div>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-500">
            {product.stock} in stock
          </span>
        </div>
        {footer}
      </div>
    </article>
  );
}

export default ProductCard;
