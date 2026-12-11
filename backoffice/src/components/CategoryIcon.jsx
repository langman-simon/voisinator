import React from "react";
import { addIcons } from "ionicons";
import * as icons from "ionicons/icons";
import "../styles/CategoryIcon.css";

addIcons(icons);

export default function CategoryIcon({ icon, color, background }) {
    return (
        <span className="category-icon" style={{ color, backgroundColor: background }}>
            <ion-icon name={icon} />
        </span>
    );
}

