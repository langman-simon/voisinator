import React, { useState } from "react";
import AdminPanel from "./AdminPanel.jsx";
import "../styles/AdminForm.css";
import IconPicker from "./IconPicker.jsx";

export default function AdminForm({ title, fields, values = {}, onSubmit, onClose, isSubmitting }) {
  const [error, setError] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    setError(null);
    const formData = new FormData(event.currentTarget);
    const data = {};
    for (const field of fields) {
      const value = formData.get(field.name);
      
      if (!field.disabled && field.type === "icon" && field.required && !value) {
        setError("Veuillez sélectionner une icône.");
        return;
      }

      if (field.disabled || value === null || (value === "" && field.omitEmpty)) continue;
      data[field.name] = field.type === "number" || field.numeric ? Number(value) : value;
    }
    if ("password" in data || "password_confirmation" in data) {
      if (!data.password || data.password !== data.password_confirmation) {
        setError("Les mots de passe doivent correspondre.");
        return;
      }
    }
    if (data.eventStartAt && data.eventEndAt) {
      if (new Date(data.eventEndAt) < new Date(data.eventStartAt)) {
        setError("La date de fin doit être postérieure ou égale à la date de début.");
        return;
      }
      data.eventStartAt = new Date(data.eventStartAt).toISOString();
      data.eventEndAt = new Date(data.eventEndAt).toISOString();
    }
    onSubmit(data);
  }

  return (
    <AdminPanel title={title}>
      <form onSubmit={handleSubmit}>
        <div className="admin-form-fields">
          {fields.map((field) => {
            const defaultValue = field.type === "password" ? "" : (values[field.name] ?? field.defaultValue ?? "");
            const common = { name: field.name, defaultValue, required: field.required, disabled: field.disabled || isSubmitting };
            return (
              <label key={field.name}>
                {field.label}
                {field.type === "icon" ? (
                  <IconPicker {...common} />
                ) :
                field.type === "select" ? (
                  <select {...common}>
                    <option value="" disabled>Choisir</option>
                    {field.options.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea {...common} maxLength={field.maxLength} rows={3} />
                ) : (
                  <input {...common} type={field.type || "text"}
                    min={field.min} max={field.max} step={field.step}
                    maxLength={field.maxLength} autoComplete={field.autoComplete}
                    pattern={field.pattern} />
                )}
              </label>
            );
          })}
        </div>
        {error && <p className="admin-message error" role="alert">{error}</p>}
        <footer className="admin-form-actions">
          <button type="button" className="admin-text-button" disabled={isSubmitting} onClick={onClose}>Annuler</button>
          <button type="submit" className="admin-primary" disabled={isSubmitting}>{isSubmitting ? "Enregistrement…" : "Enregistrer"}</button>
        </footer>
      </form>
    </AdminPanel>
  );
}
