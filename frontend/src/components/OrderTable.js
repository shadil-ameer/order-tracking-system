import { useEffect, useState } from "react";
import { api } from "../services/api";
import { socket } from "../services/socket";

export default function OrderTable() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Initial fetch
    api
      .get("/orders")
      .then(res => setOrders(res.data))
      .catch(() => setError("Failed to load orders"));

    // Live updates
    const onCreate = order => {
      setOrders(prev => [...prev, order]);
    };

    const onUpdate = updated => {
      setOrders(prev =>
        prev.map(o => (o.id === updated.id ? updated : o))
      );
    };

    socket.on("order_created", onCreate);
    socket.on("order_updated", onUpdate);

    return () => {
      socket.off("order_created", onCreate);
      socket.off("order_updated", onUpdate);
    };
  }, []);

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h3>Orders</h3>

      <table
        border="1"
        cellPadding="8"
        cellSpacing="0"
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead style={{ backgroundColor: "#f2f2f2" }}>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Mobile</th>
            <th>Merchant</th>
            <th>Status</th>
            <th>Last Updated</th>
            <th>Created Time</th>
          </tr>
        </thead>

        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No orders found
              </td>
            </tr>
          ) : (
            orders.map(order => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer_name}</td>
                <td>{order.customer_contact}</td>
                <td>{order.merchant}</td>
                <td>
  <span className={`status ${order.status}`}>
    {order.status}
  </span>
</td>

                <td>
                  {new Date(order.updated_at).toLocaleString()}
                </td>
                <td>
                  {new Date(order.created_at).toLocaleString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
