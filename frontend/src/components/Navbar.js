import { Link, useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="navbar">
      <h2 className="logo">🚚 Live Order Tracking</h2>

      <div className="nav-links">
        <Link to="/create">Create Order</Link>
        <Link to="/history">Order History</Link>
        <Link to="/status">Check Status</Link>
        <Link to="/update">Update Status</Link>

        <button
          onClick={handleLogout}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontWeight: "bold",
            color: "#c33764"
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
