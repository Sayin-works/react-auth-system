import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [role, setRole] = useState("pembeli");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Panggil fungsi login dengan username, password, dan role
    login({ username, password, role });

    if (role === "penjual") navigate("/SellerDashboard");
    else navigate("/BuyerDashboard");
  };

  return (
    <>
      {/* Background fullscreen */}
      <div
        className="full-bg"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1920&q=80')",
        }}
      ></div>

      <div className="login-container">
        <div className="login-box">
          <h2 className="login-title">Login</h2>

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <label className="login-label">Username</label>
            <input
              type="text"
              className="login-input"
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            {/* Password */}
            <label className="login-label">Password</label>
            <input
              type="password"
              className="login-input"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* Role */}
            <label className="login-label">Login sebagai:</label>
            <select
              className="login-input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="penjual">Penjual</option>
              <option value="pembeli">Pembeli</option>
            </select>

            <button type="submit" className="login-button">
              Login
            </button>
          </form>

          <p className="welcome-small-text">
            Belum punya akun? <span onClick={() => navigate("/register")}>Register</span>
          </p>
        </div>
      </div>
    </>
  );
}
