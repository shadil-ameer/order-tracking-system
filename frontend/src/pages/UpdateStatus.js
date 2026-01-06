import { useState } from "react";
import { api } from "../services/api";

export default function UpdateStatus() {
  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState("picked_up");
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const updateStatus = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!orderId.trim()) {
      setError("Order ID is required");
      return;
    }

    try {
      await api.put(`/orders/${orderId}/status`, {
        status,
        source: "admin"
      });

      setMessage("Order status updated successfully");
      setOrderId("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update status");
    }
  };

  return (
    <div>
      <h3>Update Order Status</h3>

      <form onSubmit={updateStatus}>
        <input
          placeholder="Order ID"
          value={orderId}
          onChange={e => setOrderId(e.target.value)}
          style={{ width: "100%" }}
        />
        <br /><br />

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          style={{ width: "100%" }}
        >
          <option value="picked_up">Picked Up</option>
          <option value="in_transit">In Transit</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <br /><br />

        <button type="submit">Update Status</button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
