import { useEffect, useState } from "react";
import EmptyState from "../../components/shared/EmptyState";
import OrderTable from "../../components/shared/OrderTable";
import SectionHeader from "../../components/shared/SectionHeader";
import { useAuth } from "../../contexts/AuthContext";
import { getOrdersByField } from "../../lib/firestore";

function DropshipperOrdersPage() {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    getOrdersByField("dropshipperId", currentUser.uid).then(setOrders);
  }, [currentUser]);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Referral Orders"
        title="Orders attributed to your share links"
        description="The system stores the referral code and dropshipper ID when a customer buys through your link."
      />
      {orders.length ? (
        <OrderTable orders={orders} />
      ) : (
        <EmptyState title="No referral orders found" description="Once someone buys from your shared link, the order will appear here." />
      )}
    </div>
  );
}

export default DropshipperOrdersPage;
