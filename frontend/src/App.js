import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import CreateOrder from "./pages/CreateOrder";
import OrderHistory from "./pages/OrderHistory";
import CheckStatus from "./pages/CheckStatus";
import UpdateStatus from "./pages/UpdateStatus";

import { isAuthenticated } from "./utils/auth";

function App() {
  return (
    <BrowserRouter>

      {isAuthenticated() && <Navbar />}

      <div className="container">
        <Routes>
         <Route path="/login" element={<Login />} />

          <Route
            path="/create"
            element={
              <ProtectedRoute>
                <CreateOrder />
              </ProtectedRoute>
            }
          />

          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <OrderHistory />
              </ProtectedRoute>
            }
          />

          <Route
            path="/status"
            element={
              <ProtectedRoute>
                <CheckStatus />
              </ProtectedRoute>
            }
          />

          <Route
            path="/update"
            element={
              <ProtectedRoute>
                <UpdateStatus />
              </ProtectedRoute>
            }
          />


          <Route
            path="*"
            element={
              <Navigate to={isAuthenticated() ? "/history" : "/login"} />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
