import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const roles = [
  { value: "customer", label: "Customer" },
  { value: "seller", label: "Seller" },
  { value: "dropshipper", label: "Dropshipper" },
];

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
    phone: "",
    address: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate(
        form.role === "seller"
          ? "/seller/dashboard"
          : form.role === "dropshipper"
            ? "/dropshipper/dashboard"
            : "/"
      );
    } catch (submitError) {
      setError(submitError.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <form className="surface-card p-6 sm:p-8" onSubmit={handleSubmit}>
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-cobalt">Create account</p>
        <h1 className="mt-4 font-display text-4xl font-bold">Choose your role and start using the commerce system.</h1>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <label>
            <span className="mb-2 block text-sm font-semibold text-slate-600">Full Name</span>
            <input
              className="field"
              required
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            />
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold text-slate-600">Email</span>
            <input
              className="field"
              type="email"
              required
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            />
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold text-slate-600">Password</span>
            <input
              className="field"
              type="password"
              required
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            />
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold text-slate-600">Phone</span>
            <input
              className="field"
              value={form.phone}
              onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
            />
          </label>
          <label className="md:col-span-2">
            <span className="mb-2 block text-sm font-semibold text-slate-600">Address</span>
            <textarea
              className="field min-h-24"
              value={form.address}
              onChange={(event) => setForm((current) => ({ ...current, address: event.target.value }))}
            />
          </label>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {roles.map((role) => (
            <label
              key={role.value}
              className={`cursor-pointer rounded-3xl border p-5 transition ${
                form.role === role.value ? "border-brand-cobalt bg-blue-50" : "border-slate-200 bg-white"
              }`}
            >
              <input
                className="sr-only"
                type="radio"
                name="role"
                value={role.value}
                checked={form.role === role.value}
                onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}
              />
              <p className="font-display text-2xl font-bold">{role.label}</p>
              <p className="mt-2 text-sm text-slate-600">
                {role.value === "customer"
                  ? "Browse and purchase products."
                  : role.value === "seller"
                    ? "Upload products and manage delivery."
                    : "Create promotional listings and earn from referrals."}
              </p>
            </label>
          ))}
        </div>

        {error && <p className="mt-4 text-sm font-semibold text-red-600">{error}</p>}
        <button className="primary-btn mt-6" disabled={loading}>
          {loading ? "Creating account..." : "Create Account"}
        </button>
      </form>
    </div>
  );
}

export default RegisterPage;
