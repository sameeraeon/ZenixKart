import { Eye } from "lucide-react";
import { useMemo, useState } from "react";
import { uploadImageAsset } from "../../lib/cloudinary";
import { calculateCommission } from "../../lib/helpers";

const initialForm = {
  name: "",
  price: "",
  supplierPrice: "",
  category: "Electronics",
  stock: "",
  description: "",
  size: "",
  color: "",
};

function ProductForm({ mode = "seller", onSubmit, submitting }) {
  const [form, setForm] = useState(initialForm);
  const [files, setFiles] = useState([]);
  const [previewImage, setPreviewImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const commission = useMemo(
    () => calculateCommission(form.price, form.supplierPrice),
    [form.price, form.supplierPrice]
  );

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      setUploading(true);
      const images = await Promise.all(files.map((file) => uploadImageAsset(file)));
      await onSubmit({
        ...form,
        price: Number(form.price),
        supplierPrice: mode === "dropshipper" ? Number(form.supplierPrice) : 0,
        stock: Number(form.stock),
        images,
      });
      setForm(initialForm);
      setFiles([]);
      setPreviewImage("");
    } catch (submitError) {
      setError(submitError.message || "Could not save product.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form className="surface-card p-6" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-600">Product Name</span>
          <input
            className="field"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            placeholder="Noise-cancelling headphones"
            required
          />
        </label>
        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-600">
            {mode === "dropshipper" ? "Your Selling Price" : "Price"}
          </span>
          <input
            className="field"
            type="number"
            min="0"
            value={form.price}
            onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
            placeholder="2499"
            required
          />
        </label>
        {mode === "dropshipper" && (
          <label>
            <span className="mb-2 block text-sm font-semibold text-slate-600">Original Supplier Price</span>
            <input
              className="field"
              type="number"
              min="0"
              value={form.supplierPrice}
              onChange={(event) => setForm((current) => ({ ...current, supplierPrice: event.target.value }))}
              placeholder="1800"
              required
            />
            <p className="mt-2 text-xs text-brand-cobalt">Estimated profit margin: {commission}</p>
          </label>
        )}
        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-600">Category</span>
          <select
            className="field"
            value={form.category}
            onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
          >
            <option>Fashion</option>
            <option>Electronics</option>
            <option>Mobiles</option>
            <option>Home</option>
            <option>Appliances</option>
            <option>Toys</option>
            <option>Books</option>
            <option>Food</option>
            <option>Beauty</option>
          </select>
        </label>
        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-600">Stock</span>
          <input
            className="field"
            type="number"
            min="0"
            value={form.stock}
            onChange={(event) => setForm((current) => ({ ...current, stock: event.target.value }))}
            placeholder="50"
            required
          />
        </label>
        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-600">Size</span>
          <input
            className="field"
            value={form.size}
            onChange={(event) => setForm((current) => ({ ...current, size: event.target.value }))}
            placeholder="XL, M, 30, 38"
          />
        </label>
        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-600">Colour</span>
          <input
            className="field"
            value={form.color}
            onChange={(event) => setForm((current) => ({ ...current, color: event.target.value }))}
            placeholder="Black"
          />
        </label>
        <label className="md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-600">Description</span>
          <textarea
            className="field min-h-32"
            value={form.description}
            onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
            placeholder="Explain why this product converts well and what the buyer receives."
            required
          />
        </label>
        <label className="md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-600">Images (max 4)</span>
          <input
            className="field"
            type="file"
            multiple
            accept="image/*"
            onChange={(event) =>
              setFiles((current) => [...current, ...Array.from(event.target.files || [])].slice(0, 4))
            }
            required
          />
        </label>
        {!!files.length && (
          <div className="md:col-span-2">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {files.map((file) => {
                const url = URL.createObjectURL(file);
                return (
                  <div key={`${file.name}-${file.size}`} className="relative overflow-hidden rounded-[1.2rem] border border-stone-200 bg-stone-50 p-2">
                    <img src={url} alt={file.name} className="h-28 w-full rounded-[1rem] object-cover" />
                    <div className="mt-2 flex gap-2">
                      <button type="button" className="flex flex-1 items-center justify-center rounded-full bg-white px-3 py-2 text-xs font-semibold" onClick={() => setPreviewImage(url)}>
                        <Eye size={14} className="mr-1" />
                        Zoom
                      </button>
                      <button
                        type="button"
                        className="rounded-full bg-red-50 px-3 py-2 text-xs font-semibold text-red-600"
                        onClick={() => setFiles((current) => current.filter((item) => item !== file))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {error && <p className="mt-4 text-sm font-semibold text-red-600">{error}</p>}

      <button className="primary-btn mt-6" disabled={submitting || uploading}>
        {submitting || uploading ? "Saving..." : "Save Product"}
      </button>

      {previewImage && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/60 p-4">
          <div className="max-w-3xl rounded-[2rem] bg-white p-4 shadow-soft">
            <div className="mb-3 flex justify-end">
              <button type="button" onClick={() => setPreviewImage("")}>
                X
              </button>
            </div>
            <img src={previewImage} alt="Preview" className="max-h-[75vh] w-full rounded-[1.5rem] object-contain" />
          </div>
        </div>
      )}
    </form>
  );
}

export default ProductForm;
