export function formatCurrency(amount = 0) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));
}

export function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function calculateCommission(price = 0, supplierPrice = 0) {
  const profit = Number(price) - Number(supplierPrice);
  return profit > 0 ? profit : 0;
}

export function buildShareUrl(productId, ref) {
  const url = new URL(`${window.location.origin}/product/${productId}`);
  if (ref) {
    url.searchParams.set("ref", ref);
  }
  return url.toString();
}
