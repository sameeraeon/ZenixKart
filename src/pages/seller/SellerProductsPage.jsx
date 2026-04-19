import { Copy, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import ProductCard from "../../components/shared/ProductCard";
import SectionHeader from "../../components/shared/SectionHeader";
import { useAuth } from "../../contexts/AuthContext";
import { getProductsByOwner } from "../../lib/firestore";
import { buildShareUrl } from "../../lib/helpers";

function SellerProductsPage() {
  const { currentUser } = useAuth();
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!currentUser) return;
    getProductsByOwner(currentUser.uid, "seller").then(setProducts);
  }, [currentUser]);

  async function handleCopy(productId) {
    await navigator.clipboard.writeText(buildShareUrl(productId));
    setMessage("Product URL copied.");
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="My Products"
        title="Seller catalog"
        description="Review live listings, stock levels, and shareable URLs for your own marketing."
      />
      {message && <p className="text-sm font-semibold text-brand-cobalt">{message}</p>}
      <div className="grid gap-5 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            footer={
              <div className="grid gap-3">
                <button className="secondary-btn w-full" onClick={() => handleCopy(product.id)}>
                  <Copy size={16} className="mr-2" />
                  Generate Share Link
                </button>
                <a
                  className="secondary-btn w-full"
                  href={`https://wa.me/?text=${encodeURIComponent(buildShareUrl(product.id))}`}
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

export default SellerProductsPage;
