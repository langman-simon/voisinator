import React from "react";
import AdminPanel from "./AdminPanel.jsx";
import "../styles/AdminForm.css";

export default function AdminForm({
  title,
  fields,
  values = {},
  onSubmit,
  onClose,
  isSubmitting,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(
      fields.map((field) => {
        const value = formData.get(field.name);
        return [
          field.name,
          field.type === "number" && value !== "" ? Number(value) : value,
        ];
      }),
    );

    onSubmit(data);
  }

  return (
    <AdminPanel title={title}>
      <form onSubmit={handleSubmit}>
        <div className="admin-form-fields">
          {fields.map((field) => (
            <label key={field.name}>
              {field.label}
              {field.type === "select" ? (
                <select
                  name={field.name}
                  defaultValue={values[field.name] ?? ""}
                  required={field.required}
                >
                  <option value="" disabled>
                    Choisir
                  </option>
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={field.name}
                  type={field.type || "text"}
                  defaultValue={
                    field.type === "password"
                      ? ""
                      : (values[field.name] ?? field.defaultValue ?? "")
                  }
                  required={field.required}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  maxLength={field.maxLength}
                  autoComplete={field.autoComplete}
                />
              )}
            </label>
          ))}
        </div>
        <footer className="admin-form-actions">
          <button
            type="button"
            className="admin-text-button"
            disabled={isSubmitting}
            onClick={onClose}
          >
            Annuler
          </button>
          <button
            type="submit"
            className="admin-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Enregistrement…" : "Enregistrer"}
          </button>
        </footer>
      </form>
    </AdminPanel>
  );
}
