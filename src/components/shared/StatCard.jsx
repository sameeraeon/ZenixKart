import { formatCurrency } from "../../lib/helpers";

function StatCard({ label, value, tone = "default", currency = false }) {
  const tones = {
    default: "from-white to-slate-50",
    blue: "from-blue-600 to-cyan-500 text-white",
    amber: "from-amber-500 to-orange-400 text-white",
  };

  return (
    <div className={`rounded-3xl bg-gradient-to-br ${tones[tone]} p-5 shadow-soft`}>
      <p className={`text-sm ${tone === "default" ? "text-slate-500" : "text-white/80"}`}>{label}</p>
      <p className="mt-3 font-display text-3xl font-bold">
        {currency ? formatCurrency(value) : value}
      </p>
    </div>
  );
}

export default StatCard;
