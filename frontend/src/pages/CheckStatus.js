import { useState } from "react";
import { api } from "../services/api";

export default function CheckStatus() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);

  const checkStatus = async () => {
    setError(null);
    setOrder(null);

    try {
      const res = await api.get(`/orders/${orderId}`);
      setOrder(res.data);
    } catch {
      setError("Order not found");
    }
  };

  return (
    <div>
      <h3>Check Order Status</h3>

      <input
        placeholder="Enter Order ID"
        value={orderId}
        onChange={e => setOrderId(e.target.value)}
      />
      <button onClick={checkStatus}>Check</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {order && (
        <div>
          <p>Status: <strong>{order.status}</strong></p>
          <p>Merchant: {order.merchant}</p>
        </div>
      )}
    </div>
  );
}
