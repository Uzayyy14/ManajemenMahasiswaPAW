import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import AddStudent from "./pages/AddStudent.jsx";
import StudentList from "./pages/StudentList.jsx";
import EditStudent from "./pages/EditStudent.jsx";
import "./App.css";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState("");
  const [loginData, setLoginData] = useState({ username: "", password: "" });

  useEffect(() => {
    const savedLogin = localStorage.getItem("loggedInUser");
    if (savedLogin) {
      setUser(savedLogin);
      setLoggedIn(true);
    }
  }, []);

  function handleLogin(e) {
    e.preventDefault();
    if (loginData.username === "admin" && loginData.password === "12345") {
      setLoggedIn(true);
      setUser(loginData.username);
      localStorage.setItem("loggedInUser", loginData.username);
    } else {
      alert("Username atau password salah! (Hint: admin / 12345)");
    }
  }

  function handleLogout() {
    setLoggedIn(false);
    setUser("");
    localStorage.removeItem("loggedInUser");
  }

  if (!loggedIn) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h2>Login Admin</h2>
          <p>Gunakan akun admin untuk masuk ke sistem.</p>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={loginData.username}
              onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              required
            />
            <button type="submit" className="btn login-btn">Login</button>
          </form>
          <p className="hint">Hint: admin / 12345</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="container">
        <header className="header">
          <div className="logo-section">
            <div className="logo-circle">SM</div>
            <div>
              <h1 className="logo-title">StudentManager</h1>
              <p className="logo-sub">Sistem Manajemen Mahasiswa</p>
            </div>
          </div>

          <nav className="nav">
            <Link to="/add">Tambah Mahasiswa</Link>
            <Link to="/list">Daftar Mahasiswa</Link>
            <button className="btn danger" onClick={handleLogout}>Logout</button>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/list" />} />
            <Route path="/add" element={<AddStudent />} />
            <Route path="/list" element={<StudentList />} />
            <Route path="/edit/:id" element={<EditStudent />} />
          </Routes>
        </main>

        <footer>
          <p>© {new Date().getFullYear()} StudentManager — Universitas Informatika</p>
          <p>Login sebagai: <strong>{user}</strong></p>
        </footer>
      </div>
    </Router>
  );
}
