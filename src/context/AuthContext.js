// src/context/AuthContext.js
import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Dummy database sementara
  const [usersDB, setUsersDB] = useState([
    // Contoh user awal
    { username: "admin", password: "123456", role: "penjual" },
  ]);

  // Fungsi register
  const register = ({ username, password, role }) => {
    // Cek apakah username sudah ada
    const exists = usersDB.find((u) => u.username === username);
    if (exists) {
      alert("Username sudah digunakan!");
      return false;
    }

    const newUser = { username, password, role };
    setUsersDB([...usersDB, newUser]);
    alert("Registrasi berhasil! Silakan login.");
    return true;
  };

  // Fungsi login
  const login = ({ username, password, role }) => {
    const foundUser = usersDB.find(
      (u) => u.username === username && u.password === password && u.role === role
    );

    if (foundUser) {
      setUser({ username: foundUser.username, role: foundUser.role });
      return true;
    } else {
      alert("Username, password, atau role salah!");
      return false;
    }
  };

  // Logout
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};
