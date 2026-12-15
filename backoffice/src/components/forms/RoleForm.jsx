import { useState } from "react";

export default function RoleForm({
    role = null,
    onCancel,
    onSubmit,
}) {
    const [label, setLabel] = useState(role?.label ?? "");

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({ label });
    };

    return (
        <form className="resource-form" onSubmit={handleSubmit}>
            <h2>
                {role ? "Modifier un rôle" : "Ajouter un rôle"}
            </h2>

            {role && (
                <div className="form-field">
                    <label>Identifiant</label>
                    <input value={role.id} readOnly />
                </div>
            )}

            <div className="form-field">
                <label htmlFor="role-label">Nom</label>
                <input
                    id="role-label"
                    type="text"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    maxLength={30}
                    required
                />
            </div>

            <div className="form-actions">
                <button type="submit" className="btn-primary">
                    Enregistrer
                </button>

                <button
                    type="button"
                    className="btn-secondary"
                    onClick={onCancel}
                >
                    Annuler
                </button>
            </div>
        </form>
    );
}