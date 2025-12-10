import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardPenjual from "./pages/SellerDashboard";
import DashboardPembeli from "./pages/BuyerDashboard";

import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Halaman Welcome */}
          <Route path="/" element={<Welcome />} />

          {/* Halaman Login */}
          <Route path="/login" element={<Login />} />

          {/* Halaman Register */}
          <Route path="/register" element={<Register />} />

          {/* Dashboard Penjual */}
          <Route
            path="/dashboard-penjual"
            element={
              <ProtectedRoute allowed={["penjual"]}>
                <DashboardPenjual />
              </ProtectedRoute>
            }
          />

          {/* Dashboard Pembeli */}
          <Route
            path="/dashboard-pembeli"
            element={
              <ProtectedRoute allowed={["pembeli"]}>
                <DashboardPembeli />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
