import { Eye, EyeOff, Info } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { STORE_CATEGORIES } from "../lib/constants";

function RoleAuthPage({ role }) {
  const isDropshipper = role === "dropshipper";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPlanInfo, setShowPlanInfo] = useState(isDropshipper);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    storeName: "",
    email: "",
    password: "",
    confirmPassword: "",
    categories: [],
    supplierName: "",
    supplierContact: "",
    supplierLocation: "",
    planType: "free",
  });

  const title = useMemo(() => (isDropshipper ? "Dropshipper" : "Seller"), [isDropshipper]);

  function updateCategories(category) {
    setForm((current) => {
      const exists = current.categories.includes(category);
      let next = exists
        ? current.categories.filter((item) => item !== category)
        : [...current.categories, category];

      if (isDropshipper && current.planType === "free") {
        next = [category];
      }

      return { ...current, categories: next };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "login") {
        await login(form.email, form.password);
      } else {
        if (form.password !== form.confirmPassword) {
          throw new Error("Passwords do not match.");
        }
        if (!/^\d{10}$/.test(form.phone)) {
          throw new Error("Phone number must be exactly 10 digits.");
        }
        await register({
          name: form.name,
          email: form.email,
          password: form.password,
          role,
          phone: form.phone,
          storeName: form.storeName,
          categories: form.categories,
          supplierName: form.supplierName,
          supplierContact: form.supplierContact,
          supplierLocation: form.supplierLocation,
          planType: isDropshipper ? form.planType : undefined,
        });
      }

      navigate(isDropshipper ? "/dropshipper/dashboard" : "/seller/dashboard");
    } catch (submitError) {
      setError(submitError.message || "Could not continue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl pb-28">
      <form className="section-shell" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-600">{title}</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold text-stone-950">
              {mode === "login" ? `${title} login` : `${title} signup`}
            </h1>
          </div>
          <div className="flex gap-2 rounded-full bg-stone-100 p-1">
            <button
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "login" ? "bg-white shadow" : "text-stone-500"}`}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "signup" ? "bg-white shadow" : "text-stone-500"}`}
              onClick={() => setMode("signup")}
            >
              Sign Up
            </button>
          </div>
        </div>

        {isDropshipper && mode === "signup" && showPlanInfo && (
          <div className="mt-6 rounded-[1.7rem] border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-3">
                <Info className="mt-1 text-amber-600" size={18} />
                <div>
                  <p className="font-semibold text-stone-950">What is dropshipping?</p>
                  <p className="mt-2 text-sm leading-7 text-stone-600">
                    Under free plan you can list only one product and select only one category. Premium plan is
                    Rs. 499 per month. To upgrade, contact founder on 6006775546. Delivery will be handled by your supplier.
                  </p>
                </div>
              </div>
              <button type="button" onClick={() => setShowPlanInfo(false)}>
                X
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {mode === "signup" && (
            <>
              <label>
                <span className="mb-2 block text-sm font-semibold text-stone-600">Full Name</span>
                <input className="field" required value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
              </label>
              <label>
                <span className="mb-2 block text-sm font-semibold text-stone-600">Phone Number</span>
                <input
                  className="field"
                  required
                  maxLength={10}
                  value={form.phone}
                  onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value.replace(/\D/g, "").slice(0, 10) }))}
                />
              </label>
              <label>
                <span className="mb-2 block text-sm font-semibold text-stone-600">Store Name</span>
                <input className="field" required value={form.storeName} onChange={(event) => setForm((current) => ({ ...current, storeName: event.target.value }))} />
              </label>
            </>
          )}

          <label>
            <span className="mb-2 block text-sm font-semibold text-stone-600">Email Address</span>
            <input className="field" type="email" required value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} />
          </label>

          {mode === "signup" && isDropshipper && (
            <>
              <label>
                <span className="mb-2 block text-sm font-semibold text-stone-600">Supplier Name</span>
                <input className="field" required value={form.supplierName} onChange={(event) => setForm((current) => ({ ...current, supplierName: event.target.value }))} />
              </label>
              <label>
                <span className="mb-2 block text-sm font-semibold text-stone-600">Supplier Contact</span>
                <input className="field" required value={form.supplierContact} onChange={(event) => setForm((current) => ({ ...current, supplierContact: event.target.value }))} />
              </label>
              <label className="md:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-stone-600">Supplier Location</span>
                <input className="field" required value={form.supplierLocation} onChange={(event) => setForm((current) => ({ ...current, supplierLocation: event.target.value }))} />
              </label>
            </>
          )}

          <label className="relative">
            <span className="mb-2 block text-sm font-semibold text-stone-600">Password</span>
            <input
              className="field pr-12"
              type={showPassword ? "text" : "password"}
              required
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            />
            <button type="button" className="absolute right-4 top-11 text-stone-400" onClick={() => setShowPassword((current) => !current)}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </label>

          {mode === "signup" && (
            <label className="relative">
              <span className="mb-2 block text-sm font-semibold text-stone-600">Confirm Password</span>
              <input
                className="field pr-12"
                type={showConfirmPassword ? "text" : "password"}
                required
                value={form.confirmPassword}
                onChange={(event) => setForm((current) => ({ ...current, confirmPassword: event.target.value }))}
              />
              <button type="button" className="absolute right-4 top-11 text-stone-400" onClick={() => setShowConfirmPassword((current) => !current)}>
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </label>
          )}

          {mode === "signup" && (
            <label className="md:col-span-2">
              <span className="mb-2 block text-sm font-semibold text-stone-600">Select Categories</span>
              <div className="grid gap-3 sm:grid-cols-3">
                {STORE_CATEGORIES.filter((category) => category !== "For you").map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`rounded-[1.2rem] border px-4 py-3 text-sm font-semibold transition ${
                      form.categories.includes(category) ? "border-amber-400 bg-amber-50" : "border-stone-200 bg-white"
                    }`}
                    onClick={() => updateCategories(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </label>
          )}

        </div>

        {error && <p className="mt-5 text-sm font-semibold text-red-600">{error}</p>}

        <button className="primary-btn mt-6" disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default RoleAuthPage;
