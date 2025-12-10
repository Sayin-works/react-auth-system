import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/register.css";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);

  const [role, setRole] = useState("pembeli");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Password dan konfirmasi password tidak sama!");
      return;
    }

    // Panggil fungsi register dari AuthContext
    register({ username, password, role });

    // Redirect ke login
    navigate("/login");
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

      <div
        className="register-container"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <div className="register-box">
          <h2 className="register-title">Register</h2>

          <form onSubmit={handleSubmit}>
            <label className="register-label">Username</label>
            <input
              type="text"
              className="register-input"
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label className="register-label">Password</label>
            <input
              type="password"
              className="register-input"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <label className="register-label">Konfirmasi Password</label>
            <input
              type="password"
              className="register-input"
              placeholder="Masukkan ulang password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <label className="register-label">Daftar sebagai:</label>
            <select
              className="register-input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="penjual">Penjual</option>
              <option value="pembeli">Pembeli</option>
            </select>

            <button type="submit" className="register-button">
              Register
            </button>
          </form>

          <p className="register-small-text">
            Sudah punya akun? <span onClick={() => navigate("/login")}>Login</span>
          </p>
        </div>
      </div>
    </>
  );
}
