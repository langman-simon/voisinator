// inspirations :
// https://chatgpt.com/
// https://react.dev/learn/rendering-lists
export default function DataTable({
  columns,
  rows,
  onRowClick,
  onDelete,
  selectedId,
  roleOptions = [],
  onRoleChange,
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
                {column.key === "role_label" && onRoleChange ? (
                  <select
                    aria-label={`Rôle de ${row.pseudo}`}
                    value={row.role_id}
                    onClick={(event) => event.stopPropagation()}
                    onChange={(event) =>
                      onRoleChange(row, Number(event.target.value))
                    }
                  >
                    {roleOptions.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                ) : column.render ? (
                  column.render(row)
                ) : (
                  row[column.key]
                )}
              </td>
            ))}
            <td>
              <div className="row-actions">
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
