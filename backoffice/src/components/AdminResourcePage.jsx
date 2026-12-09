import React from "react";
import "../styles/AdminResourcePage.css";

export default function AdminResourcePage({
  title,
  description,
  filters,
  actions,
  table,
  message,
  panel,
  pagination,
}) {
  return (
    <section className="admin-resource-page">
      <header className="admin-resource-header">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </header>
      <div className="admin-resource-toolbar">
        <div className="admin-resource-filters">{filters}</div>
        <div className="admin-resource-actions">{actions}</div>
      </div>
      <div className="admin-resource-table">{table}</div>
      <div className="admin-resource-secondary">
        <div>{message}</div>
        <div>{panel}</div>
      </div>
      <footer className="admin-resource-pagination">{pagination}</footer>
    </section>
  );
}
