import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function LoginPage() {
  const { login, profile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { user, profile: nextProfile } = await login(form.email, form.password);
      const role = nextProfile?.role || profile?.role;
      const destination =
        location.state?.from ||
        (role === "seller"
          ? "/seller/dashboard"
          : role === "dropshipper"
            ? "/dropshipper/dashboard"
            : role === "admin"
              ? "/admin/dashboard"
            : "/cart");
      navigate(destination);
      return user;
    } catch (submitError) {
      setError(submitError.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg">
      <form className="surface-card p-6 sm:p-8" onSubmit={handleSubmit}>
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-cobalt">Welcome back</p>
        <h1 className="mt-4 font-display text-4xl font-bold">Login to continue checkout and dashboard access.</h1>
        <div className="mt-8 space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-600">Email</span>
            <input
              className="field"
              type="email"
              required
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-600">Password</span>
            <input
              className="field"
              type="password"
              required
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            />
          </label>
        </div>
        {error && <p className="mt-4 text-sm font-semibold text-red-600">{error}</p>}
        <button className="primary-btn mt-6 w-full" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <p className="mt-5 text-sm text-slate-500">
          New to ZenixKart?{" "}
          <Link className="font-semibold text-brand-cobalt" to="/register">
            Create your account
          </Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
