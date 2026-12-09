import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { loginAdmin } from "../store/slices/authSlice.js";
import "../styles/Login.css";

export default function Login() {
  const dispatch = useDispatch();
  const { token, user, loading, error } = useSelector((state) => state.auth);

  if (token && user?.role_label === "admin") {
    return <Navigate to="/admin/users" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    dispatch(
      loginAdmin({ email: data.get("email"), password: data.get("password") }),
    );
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="admin-brand">
          <h2>Voisinator</h2>
          <span>ADMIN</span>
        </div>
        <h1>Connexion</h1>
        <p>Accès réservé aux administrateurs.</p>
        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Adresse e-mail
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label>
            Mot de passe
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
          {error && (
            <p className="admin-message error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="admin-primary" disabled={loading}>
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </section>
    </main>
  );
}
