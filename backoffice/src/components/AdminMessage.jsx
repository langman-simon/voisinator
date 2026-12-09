import React from "react";

export default function AdminMessage({ error, children }) {
  if (!children) return null;

  return (
    <p
      className={`admin-message ${error ? "error" : "success"}`}
      role={error ? "alert" : "status"}
    >
      {children}
    </p>
  );
}
