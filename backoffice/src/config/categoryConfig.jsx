// IonIcon iplmenet with help of IA
import { defineCustomElements } from "ionicons/loader";
import { addIcons } from "ionicons";
import * as icons from "ionicons/icons";

addIcons(icons);
defineCustomElements(window);

export const searchKeys = [
  "id",
  "label",
  "description",
];

export const columns = [
  { key: "id", label: "ID" },
  { key: "label", label: "Nom" },
  { key: "description", label: "Description" },
  {
    key: "icon",
    label: "Icône",
    render: (row) => (
        <ion-icon
            name={row.icon}
            style={{
                fontSize: "24px",
                color: row.icon_color,
                backgroundColor: row.icon_background,
                padding: "8px",
                borderRadius: "8px",
            }}
        />
    ),
},
  { key: "icon_color", label: "Couleur de l'icône" },
  { key: "icon_background", label: "Couleur de fond" },
];

export const fields = [
  { key: "id", label: "Identifiant" },
  { key: "label", label: "Nom" },
  { key: "description", label: "Description" },
  { key: "icon", label: "Icône" },
  { key: "icon_color", label: "Couleur de l'icône" },
  { key: "icon_background", label: "Couleur de fond" },
];