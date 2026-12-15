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
        <form onSubmit={handleSubmit}>
            <h2>
                {category ? "Modifier une catégorie" : "Ajouter une catégorie"}
            </h2>

            <label>Nom</label>
            <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                required
            />

            <label>Description</label>
            <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            />

            <label>Icône</label>
            <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                required
            />

            <label>Couleur de l'icône</label>
            <input
                type="text"
                value={iconColor}
                onChange={(e) => setIconColor(e.target.value)}
                required
            />

            <label>Couleur de fond</label>
            <input
                type="text"
                value={iconBackground}
                onChange={(e) => setIconBackground(e.target.value)}
                required
            />

            <button type="submit">Enregistrer</button>

            <button type="button" onClick={onCancel}>
                Annuler
            </button>
        </form>
    );
}