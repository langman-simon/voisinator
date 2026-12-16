import { useState } from "react";
import IconPicker from "../IconPicker";

export default function CategoryForm({
    category = null,
    onCancel,
    onSubmit,
}) {
    const [label, setLabel] = useState(category?.label ?? "");
    const [description, setDescription] = useState(category?.description ?? "");
    const [icon, setIcon] = useState(category?.icon ?? "");
    const [iconColor, setIconColor] = useState(
        category?.icon_color ?? "#D16255"
    );

    const iconBackground = lightenColor(iconColor);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!icon) {
            alert("Veuillez sélectionner une icône.");
            return;
        }

        onSubmit({
            label,
            description,
            icon,
            icon_color: iconColor,
            icon_background: iconBackground,
        });
    };

    return (
        <form className="resource-form category-from" onSubmit={handleSubmit}>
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

            <div className="form-field category-description">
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

            <div className="category-appearance">
                <h3>Apparence de la catégorie</h3>

                <div className="category-appearance-grid">
                    <div className="form-field">
                        <label>Choisir une icône</label>

                        <IconPicker
                            value={icon}
                            onChange={setIcon}
                            color={iconColor}
                            background={iconBackground}
                        />
                    </div>

                    <div className="category-appearance-settings">
                        <div className="form-field">
                            <label htmlFor="category-icon-color">
                                Couleur de l'icône
                            </label>

                            <div className="category-color-picker">
                                <input
                                    id="category-icon-color"
                                    type="color"
                                    value={iconColor}
                                    onChange={(e) => setIconColor(e.target.value)}
                                />
                                <span>{iconColor.toUpperCase()}</span>
                            </div>
                        </div>

                        <div className="form-field">
                            <label>Aperçu</label>

                            <div
                                className="category-icon-preview"
                                style={{
                                    color: iconColor,
                                    backgroundColor: iconBackground,
                                }}
                            >
                                {icon && <ion-icon name={icon} />}
                            </div>
                        </div>
                    </div>
                </div>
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

// Généré par IA
function lightenColor(hex) {
    const opacity = 0.12;

    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    const mix = (value) =>
        Math.round(value * opacity + 255 * (1 - opacity))
            .toString(16)
            .padStart(2, "0");

    return `#${mix(r)}${mix(g)}${mix(b)}`.toUpperCase();
}
// Fin du code généré par IA