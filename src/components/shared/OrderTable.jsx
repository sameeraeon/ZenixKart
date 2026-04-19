import { ORDER_STATUSES } from "../../lib/constants";
import { formatCurrency } from "../../lib/helpers";

function OrderTable({ orders, canUpdateStatus = false, onStatusChange }) {
  return (
    <div className="surface-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-500">Order</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-500">Customer</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-500">Products</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-500">Amount</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="px-4 py-4 font-semibold text-brand-ink">#{order.id.slice(0, 6)}</td>
                <td className="px-4 py-4">
                  <p className="font-semibold text-brand-ink">{order.customerName}</p>
                  <p className="text-slate-500">{order.customerEmail}</p>
                  {order.customerPhone && <p className="text-slate-500">{order.customerPhone}</p>}
                  {order.shippingAddress && (
                    <p className="mt-1 text-xs text-slate-400">
                      {order.shippingAddress}, {order.city}, {order.state} - {order.pincode}
                    </p>
                  )}
                </td>
                <td className="px-4 py-4">
                  <div className="space-y-1">
                    {order.products?.map((item) => (
                      <p key={`${order.id}-${item.productId}`} className="text-slate-600">
                        {item.name} x {item.quantity}
                      </p>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4 font-semibold text-brand-ink">{formatCurrency(order.amount)}</td>
                <td className="px-4 py-4">
                  {canUpdateStatus ? (
                    <select
                      className="field max-w-[180px]"
                      value={order.status}
                      onChange={(event) => onStatusChange(order.id, event.target.value)}
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold capitalize text-brand-cobalt">
                      {order.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrderTable;
