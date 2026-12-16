import { useState } from "react";
import * as icons from "ionicons/icons";

// Généré par IA
const iconNames = Object.keys(icons)
    .filter((name) => name.endsWith("Outline"))
    .map((name) =>
        name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
    )
    .sort();
// Fin du code généré par IA

export default function IconPicker({ value, onChange, color, background }) {
    const [search, setSearch] = useState("");

    const filteredIcons = iconNames.filter((name) =>
        name.includes(search.toLowerCase())
    );

    return (
        <div className="icon-picker">
            <input
                type="text"
                placeholder="Rechercher une icône..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="icon-grid">
                {filteredIcons.map((name) => (
                    <button
                        key={name}
                        type="button"
                        title={name}
                        className="icon-option"
                        onClick={() => onChange(name)}
                        style={{
                            color: value === name ? color : "#555",
                            backgroundColor: value === name
                                ? background
                                : "transparent",
                        }}
                    >
                        <ion-icon name={name} />
                    </button>
                ))}
            </div>

            <small>{value || "Aucune icône sélectionnée"}</small>
        </div>
    );
}