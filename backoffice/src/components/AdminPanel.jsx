import React from "react";
import "../styles/AdminPanel.css";

export default function AdminPanel({ title, children }) {
  return (
    <section className="admin-panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
