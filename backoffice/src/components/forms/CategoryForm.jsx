import { useState } from "react";

export default function CategoryForm({
    category = null,
    onCancel,
    onSubmit,
}) {
    const [label, setLabel] = useState(category?.label ?? "");
    const [description, setDescription] = useState(category?.description ?? "");
    const [icon, setIcon] = useState(category?.icon ?? "");
    const [iconColor, setIconColor] = useState(category?.icon_color ?? "");
    const [iconBackground, setIconBackground] = useState(category?.icon_background ?? "");

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            label,
            description,
            icon,
            icon_color: iconColor,
            icon_background: iconBackground,
        });
    };

    return (
        <form className="resource-form" onSubmit={handleSubmit}>
            <h2>
                {category ? "Modifier une catégorie" : "Ajouter une catégorie"}
            </h2>

            {category && (
                <div className="form-field">
                    <label htmlFor="category-id">Identifiant</label>
                    <input
                        id="category-id"
                        type="text"
                        value={category.id}
                        readOnly
                    />
                </div>
            )}

            <div className="form-field">
                <label htmlFor="category-label">Nom</label>
                <input
                    id="category-label"
                    type="text"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    maxLength={50}
                    required
                />
            </div>

            <div className="form-field">
                <label htmlFor="category-description">Description</label>
                <input
                    id="category-description"
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={255}
                    required
                />
            </div>

            <div className="form-field">
                <label htmlFor="category-icon">Icône</label>
                <input
                    id="category-icon"
                    type="text"
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    maxLength={100}
                    required
                />
            </div>

            <div className="form-field">
                <label htmlFor="category-icon-color">Couleur de l'icône</label>
                <input
                    id="category-icon-color"
                    type="text"
                    value={iconColor}
                    onChange={(e) => setIconColor(e.target.value)}
                    required
                />
            </div>

            <div className="form-field">
                <label htmlFor="category-icon-background">Couleur de fond</label>
                <input
                    id="category-icon-background"
                    type="text"
                    value={iconBackground}
                    onChange={(e) => setIconBackground(e.target.value)}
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