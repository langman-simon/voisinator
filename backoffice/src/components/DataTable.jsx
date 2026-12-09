import React from "react";
import "../styles/DataTable.css";

export default function DataTable({
  columns,
  rows,
  selectedId,
  onRowSelect,
  disabled = false,
}) {
  function valueOf(column, row) {
    return column.render ? column.render(row) : (row[column.key] ?? "—");
  }

  return (
    <table className="admin-data-table">
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.key} scope="col">
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={row.id}
            className={row.id === selectedId ? "selected" : ""}
            onClick={() => !disabled && onRowSelect(row)}
          >
            {columns.map((column, index) =>
              index === 0 ? (
                <th key={column.key} scope="row">
                  <button
                    type="button"
                    className="admin-row-button"
                    disabled={disabled}
                    aria-pressed={row.id === selectedId}
                    onClick={(event) => {
                      event.stopPropagation();
                      onRowSelect(row);
                    }}
                  >
                    {valueOf(column, row)}
                  </button>
                </th>
              ) : (
                <td key={column.key}>{valueOf(column, row)}</td>
              ),
            )}
          </tr>
        ))}
        {rows.length === 0 && (
          <tr>
            <td colSpan={columns.length}>Aucun résultat.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
