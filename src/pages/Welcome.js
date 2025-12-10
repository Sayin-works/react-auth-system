import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/welcome.css";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <>
      {/* Background fullscreen */}
      <div
        className="full-bg"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1920&q=80')"
        }}
      ></div>

      <div className="welcome-container" style={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh"}}>
        <div className="welcome-box">
          <h1 className="welcome-title">Selamat Datang</h1>
          <p className="welcome-subtitle">Ingin cari property yang terbaik bersama kami?</p>

          <button
            className="welcome-button"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <p className="welcome-small-text">
            Belum punya akun? <span onClick={() => navigate("/register")}>Register</span>
          </p>
        </div>
      </div>
    </>
  );
}
