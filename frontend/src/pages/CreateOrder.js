import { useState } from "react";
import { api } from "../services/api";

export default function CreateOrder() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [merchant, setMerchant] = useState("");
  const [error, setError] = useState(null);
  const [mobile, setMobile] = useState("");


  const submit = async (e) => {
  e.preventDefault();
  setError(null);

  if (!/^[0-9]{10}$/.test(mobile)) {
    setError("Mobile number must be 10 digits");
    return;
  }

  try {
    await api.post("/orders", {
      customer: {
        name,
        contact: mobile
      },
      merchant
    });

    setName("");
    setMobile("");
    setMerchant("");
  } catch (err) {
    setError(err.response?.data?.error || "Failed to create order");
  }
};

return (
  <div style={{ marginBottom: "25px" }}>
    <h3>Create Order</h3>

    <form onSubmit={submit}>
      <input placeholder="Customer Name" value={name}
        onChange={e => setName(e.target.value)} required />
      <br /><br />


      <input placeholder="Merchant" value={merchant}
        onChange={e => setMerchant(e.target.value)} required />
      <br /><br />
    <input
  placeholder="Mobile Number"
  value={mobile}
  onChange={e => setMobile(e.target.value)}
  required
/>
<br /><br />

      <button
        type="submit"
        style={{
          backgroundColor: "#1d2671",
          color: "#fff",
          padding: "8px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Create Order
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  </div>
);

}
