import { useEffect, useState } from "react";
import EmptyState from "../../components/shared/EmptyState";
import OrderTable from "../../components/shared/OrderTable";
import SectionHeader from "../../components/shared/SectionHeader";
import { useAuth } from "../../contexts/AuthContext";
import { getOrdersByField, updateOrderStatus } from "../../lib/firestore";

function SellerOrdersPage() {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    getOrdersByField("sellerId", currentUser.uid).then(setOrders);
  }, [currentUser]);

  async function handleStatusChange(orderId, status) {
    await updateOrderStatus(orderId, status);
    setOrders((current) => current.map((order) => (order.id === orderId ? { ...order, status } : order)));
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Seller Orders"
        title="Order queue"
        description="Manage fulfilment with status changes from pending through delivered."
      />
      {orders.length ? (
        <OrderTable orders={orders} canUpdateStatus onStatusChange={handleStatusChange} />
      ) : (
        <EmptyState title="No orders found" description="Published products will start generating orders once customers check out." />
      )}
    </div>
  );
}

export default SellerOrdersPage;
