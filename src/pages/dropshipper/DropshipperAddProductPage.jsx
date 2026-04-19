import { useState } from "react";
import ProductForm from "../../components/shared/ProductForm";
import SectionHeader from "../../components/shared/SectionHeader";
import { useAuth } from "../../contexts/AuthContext";
import { createProduct, getProductsByOwner } from "../../lib/firestore";

function DropshipperAddProductPage() {
  const { currentUser, profile } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(product) {
    setSubmitting(true);
    try {
      const existingProducts = await getProductsByOwner(currentUser.uid, "dropshipper");
      if ((profile?.planType || "free") === "free" && existingProducts.length >= 1) {
        throw new Error("Free plan allows only one listed product. Contact founder to upgrade.");
      }

      await createProduct({
        ...product,
        dropshipperId: currentUser.uid,
        ownerId: currentUser.uid,
        ownerRole: "dropshipper",
        sellerId: product.sellerId || null,
        dropshipperName: profile?.name || "",
        storeName: profile?.storeName || "",
        dropshipperPhone: profile?.phone || "",
      });
      setSuccess(true);
    } catch (error) {
      alert(error.message || "Failed to add product.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Dropshipper Catalog" title="Add Product" description="Create a simple sourced listing." />
      <ProductForm mode="dropshipper" onSubmit={handleSubmit} submitting={submitting} />
      {success && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-[2rem] bg-white p-6 text-center shadow-soft">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">Success</div>
            <h3 className="mt-4 font-display text-3xl font-bold text-stone-950">Product added successfully</h3>
            <button className="primary-btn mt-6" onClick={() => setSuccess(false)}>
              Back
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DropshipperAddProductPage;
