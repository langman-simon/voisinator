// STYLES : charge l'apparence commune des tableaux administratifs.
import "../styles/DataTable.css";
// COMPOSANT GÉNÉRIQUE : affiche un tableau à partir
// d'une configuration de colonnes et d'un ensemble de données.
export default function DataTable({ columns, rows }) {
  return (
    <table className="admin-data-table">
      {/* EN-TÊTES : génère dynamiquement les titres des colonnes. */}
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.key}>{column.label}</th>
          ))}
        </tr>
      </thead>{" "}
      {/* CORPS : génère les lignes et leurs cellules
          selon les données et la configuration des colonnes. */}
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            {columns.map((column) => (
              <td key={column.key}>
                {column.render ? column.render(row) : row[column.key]}
              </td>
            ))}
          </tr>
        ))}

        {/* ÉTAT VIDE : informe l'administrateur
            lorsqu'aucune donnée n'est disponible. */}
        {rows.length === 0 && (
          <tr>
            <td colSpan={columns.length}>Aucun résultat.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
