import { useEffect, useState } from "react";
import EmptyState from "../../components/shared/EmptyState";
import SectionHeader from "../../components/shared/SectionHeader";
import StatCard from "../../components/shared/StatCard";
import { useAuth } from "../../contexts/AuthContext";
import { getEarningsByField } from "../../lib/firestore";
import { formatCurrency } from "../../lib/helpers";

function DropshipperEarningsPage() {
  const { currentUser } = useAuth();
  const [earnings, setEarnings] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    getEarningsByField("dropshipperId", currentUser.uid).then(setEarnings);
  }, [currentUser]);

  const total = earnings.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Commission"
        title="Dropshipper earnings"
        description="Profit is calculated from your selling price minus the supplier price stored on each product."
      />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total Commission" value={total} currency tone="amber" />
        <StatCard label="Paid Orders" value={earnings.length} />
        <StatCard label="Average Commission" value={earnings.length ? total / earnings.length : 0} currency tone="blue" />
      </div>
      {earnings.length ? (
        <div className="surface-card p-6">
          <div className="space-y-3">
            {earnings.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b border-slate-100 py-3 last:border-b-0">
                <div>
                  <p className="font-semibold text-brand-ink">Order #{item.orderId?.slice(0, 6)}</p>
                  <p className="text-sm text-slate-500">Seller {item.sellerId?.slice(0, 6) || "direct"}</p>
                </div>
                <p className="font-bold">{formatCurrency(item.amount)}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <EmptyState title="No commission yet" description="After orders are attributed to your referral links, the earning ledger will populate here." />
      )}
    </div>
  );
}

export default DropshipperEarningsPage;
