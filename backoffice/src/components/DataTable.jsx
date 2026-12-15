// inspirations :
// https://chatgpt.com/
// https://react.dev/learn/rendering-lists
export default function DataTable({
  columns,
  rows,
  onRowClick,
  onDelete,
  onView,
  selectedId,
}) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.key}>{column.label}</th>
          ))}
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {rows.map((row) => (
          <tr
            key={row.id}
            className={selectedId === row.id ? "selected-row" : ""}
            onClick={() => onRowClick(row)}
          >
            {columns.map((column) => (
              <td key={column.key}>
                {column.render
                  ? column.render(row)
                  : row[column.key]}
              </td>
            ))}
            <td>
              <div className="row-actions">
                {onView && (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={(e) => {
                      e.stopPropagation();
                      onView(row);
                    }}
                  >
                    Voir
                  </button>
                )}

                <button
                  type="button"
                  className="btn-danger"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(row);
                  }}
                >
                  Supprimer
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}