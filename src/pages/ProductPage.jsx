import { Copy, Share2, ShoppingCart, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { uploadImageAsset } from "../lib/cloudinary";
import { createReview, getProduct, getReviewsByProduct } from "../lib/firestore";
import { buildShareUrl, formatCurrency } from "../lib/helpers";

function ProductPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart, setReferenceMeta } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [reviews, setReviews] = useState([]);
  const [activeImage, setActiveImage] = useState("");
  const [reviewForm, setReviewForm] = useState({ text: "", rating: 5 });
  const [reviewImage, setReviewImage] = useState(null);
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    getProduct(id).then((item) => {
      setProduct(item);
      setActiveImage(item?.images?.[0] || "");
      setLoading(false);
    });
    getReviewsByProduct(id).then(setReviews);
  }, [id]);

  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref) {
      setReferenceMeta({
        ref,
        dropshipperId: ref.replace("drop-", ""),
      });
    }
  }, [searchParams, setReferenceMeta]);

  if (loading) {
    return <div className="surface-card p-10 text-center text-slate-500">Loading product...</div>;
  }

  if (!product) {
    return <div className="surface-card p-10 text-center text-slate-500">Product not found.</div>;
  }

  const shareUrl = buildShareUrl(product.id, searchParams.get("ref"));

  async function handleCopy() {
    await navigator.clipboard.writeText(shareUrl);
    setMessage("Share URL copied.");
  }

  async function handleSubmitReview(event) {
    event.preventDefault();
    setSubmittingReview(true);
    try {
      const image = reviewImage ? await uploadImageAsset(reviewImage) : "";
      await createReview({
        productId: product.id,
        userId: null,
        userName: "Customer",
        rating: Number(reviewForm.rating),
        text: reviewForm.text,
        image,
      });
      const updated = await getReviewsByProduct(id);
      setReviews(updated);
      setReviewForm({ text: "", rating: 5 });
      setReviewImage(null);
    } finally {
      setSubmittingReview(false);
    }
  }

  return (
    <>
      <Helmet>
        <title>{product.name} | ZenixKart</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="surface-card overflow-hidden">
            <img
              src={activeImage || product.images?.[0] || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80"}
              alt={product.name}
              className="h-full max-h-[560px] w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {(product.images?.length ? product.images : [product.images?.[0]]).filter(Boolean).map((image) => (
              <button key={image} type="button" className="surface-card overflow-hidden" onClick={() => setActiveImage(image)}>
                <img src={image} alt={product.name} className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="surface-card h-fit p-6 sm:p-8">
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-amber-600">
            {product.category}
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold">{product.name}</h1>
          <p className="mt-5 text-base leading-7 text-slate-600">{product.description}</p>
          <p className="mt-5 text-3xl font-extrabold text-brand-ink">{formatCurrency(product.price)}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button className="primary-btn" onClick={() => addToCart(product)}>
              <ShoppingCart size={18} className="mr-2" />
              Add to Cart
            </button>
            <button
              className="rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white"
              onClick={() => navigate("/checkout", { state: { items: [{ ...product, quantity: 1 }] } })}
            >
              Buy Now
            </button>
            <button className="secondary-btn" onClick={handleCopy}>
              <Copy size={18} className="mr-2" />
              Copy Link
            </button>
            <a className="secondary-btn" href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer">
              <Share2 size={18} className="mr-2" />
              Share
            </a>
          </div>

          <div className="mt-8 grid gap-4 rounded-3xl bg-slate-50 p-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Stock</p>
              <p className="mt-1 font-semibold">{product.stock} units ready</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Owner model</p>
              <p className="mt-1 font-semibold capitalize">{product.ownerRole || "seller"}</p>
            </div>
          </div>

          {message && <p className="mt-4 text-sm font-semibold text-emerald-600">{message}</p>}
        </div>
      </div>

      <section className="section-shell mt-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <form onSubmit={handleSubmitReview}>
            <h2 className="font-display text-3xl font-bold text-stone-950">Write a review</h2>
            <div className="mt-5 space-y-4">
              <label>
                <span className="mb-2 block text-sm font-semibold text-stone-600">Rating</span>
                <select
                  className="field"
                  value={reviewForm.rating}
                  onChange={(event) => setReviewForm((current) => ({ ...current, rating: event.target.value }))}
                >
                  {[5, 4, 3, 2, 1].map((value) => (
                    <option key={value} value={value}>
                      {value} Stars
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="mb-2 block text-sm font-semibold text-stone-600">Review</span>
                <textarea
                  className="field min-h-32"
                  value={reviewForm.text}
                  onChange={(event) => setReviewForm((current) => ({ ...current, text: event.target.value }))}
                  placeholder="Write your product experience"
                  required
                />
              </label>
              <label>
                <span className="mb-2 block text-sm font-semibold text-stone-600">Upload review image</span>
                <input className="field" type="file" accept="image/*" onChange={(event) => setReviewImage(event.target.files?.[0] || null)} />
              </label>
            </div>
            <button className="primary-btn mt-5" disabled={submittingReview}>
              {submittingReview ? "Submitting..." : "Submit Review"}
            </button>
          </form>

          <div>
            <h2 className="font-display text-3xl font-bold text-stone-950">Reviews</h2>
            <div className="mt-5 space-y-4">
              {reviews.length ? (
                reviews.map((review) => (
                  <div key={review.id} className="rounded-[1.5rem] border border-stone-200 bg-stone-50 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-semibold text-stone-950">{review.userName}</p>
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: Number(review.rating || 5) }).map((_, index) => (
                          <Star key={index} size={14} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-stone-600">{review.text}</p>
                    {review.image && <img src={review.image} alt="Review" className="mt-4 h-40 w-40 rounded-[1rem] object-cover" />}
                  </div>
                ))
              ) : (
                <p className="rounded-[1.5rem] bg-stone-50 p-5 text-stone-500">No reviews yet. Be the first to write one.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductPage;
