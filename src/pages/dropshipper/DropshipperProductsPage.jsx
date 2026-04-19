import { Copy, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import ProductCard from "../../components/shared/ProductCard";
import SectionHeader from "../../components/shared/SectionHeader";
import { useAuth } from "../../contexts/AuthContext";
import { getProductsByOwner } from "../../lib/firestore";
import { buildShareUrl } from "../../lib/helpers";

function DropshipperProductsPage() {
  const { currentUser } = useAuth();
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!currentUser) return;
    getProductsByOwner(currentUser.uid, "dropshipper").then(setProducts);
  }, [currentUser]);

  async function handleCopy(productId) {
    const ref = `drop-${currentUser.uid}`;
    await navigator.clipboard.writeText(buildShareUrl(productId, ref));
    setMessage(`Referral URL copied with ref=${ref}`);
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Share Catalog"
        title="My dropshipper products"
        description="Each product can generate a share link that preserves your referral ID through checkout."
      />
      {message && <p className="text-sm font-semibold text-brand-cobalt">{message}</p>}
      <div className="grid gap-5 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            badge={
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-brand-amber">
                Margin listing
              </span>
            }
            footer={
              <div className="grid gap-3">
                <button className="secondary-btn w-full" onClick={() => handleCopy(product.id)}>
                  <Copy size={16} className="mr-2" />
                  Generate Share Link
                </button>
                <a
                  className="secondary-btn w-full"
                  href={`https://wa.me/?text=${encodeURIComponent(buildShareUrl(product.id, `drop-${currentUser.uid}`))}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} className="mr-2" />
                  Share on WhatsApp
                </a>
              </div>
            }
          />
        ))}
      </div>
    </div>
  );
}

export default DropshipperProductsPage;
