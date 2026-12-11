import React, { useState } from "react";
import * as ionicons from "ionicons/icons";
import "../styles/IconPicker.css";

const icons = Object.keys(ionicons)
  .filter((name) => name.endsWith("Outline"))
  .map((name) =>
    name.replace(/([A-Z])/g, "-$1").toLowerCase()
  )
  .sort();

export default function IconPicker({ name, defaultValue, disabled }) {
  const [selected, setSelected] = useState(defaultValue || "");
  const [search, setSearch] = useState("");

  const filteredIcons = icons.filter((icon) =>
    icon.includes(search.trim().toLowerCase())
  );

  return (
    <div className="icon-picker">
      <input
        type="hidden"
        name={name}
        value={selected}
        disabled={disabled}
      />

      <input
        type="search"
        placeholder="Rechercher une icône..."
        aria-label="Rechercher une icône"
        value={search}
        disabled={disabled}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div className="icon-grid">
        {filteredIcons.map((icon) => (
          <button
            key={icon}
            type="button"
            disabled={disabled}
            title={icon}
            aria-label={icon}
            aria-pressed={selected === icon}
            className={`icon-option ${selected === icon ? "selected" : ""}`}
            onClick={() => setSelected(icon)}
          >
            <ion-icon name={icon} />
          </button>
        ))}
      </div>

      {filteredIcons.length === 0 && (
        <p>Aucune icône trouvée.</p>
      )}

      <small>{selected || "Aucune icône sélectionnée"}</small>
    </div>
  );
}