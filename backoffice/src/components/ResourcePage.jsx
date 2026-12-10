import React from "react";
import AdminResourcePage from "./AdminResourcePage.jsx";
import AdminPanel from "./AdminPanel.jsx";
import AdminForm from "./AdminForm.jsx";
import AdminMessage from "./AdminMessage.jsx";
import DataTable from "./DataTable.jsx";
import Pagination from "./Pagination.jsx";
import useAdminResource from "../hooks/useAdminResource.js";

export default function ResourcePage({
  resource,
  title,
  description,
  columns,
  details,
  searchKeys,
  filters = [],
  operations = {},
  notice,
}) {
  const admin = useAdminResource(resource, searchKeys, filters);
  const { selected, mode, saving } = admin;
  const operation = operations[mode];
  const editButtons = Object.entries(operations).filter(
    ([key]) => key !== "add",
  );

  function isDisabled(action, row = selected) {
    return !action?.execute || (typeof action.disabled === "function" ? action.disabled(row) : Boolean(action.disabled));
  }

  function submit(values = {}) {
    if (isDisabled(operation)) return;
    return admin.save(
      (token) => operation.execute(token, selected, values),
      operation.success || "Opération effectuée.",
      mode === "delete",
    );
  }

  let panel = null;

  if (operation && !isDisabled(operation) && (selected || mode === "add")) {
    panel =
      mode === "delete" ? (
        <AdminPanel title={operation.title}>
          <p>
            {operation.warning ||
              "Confirmer la suppression définitive de cet élément ?"}
          </p>
          <div className="admin-form-actions">
            <button
              type="button"
              className="admin-text-button"
              disabled={saving}
              onClick={() => admin.open("detail")}
            >
              Annuler
            </button>
            <button
              type="button"
              className="admin-primary"
              disabled={saving}
              onClick={() => submit()}
            >
              {saving ? "Suppression…" : "Confirmer la suppression"}
            </button>
          </div>
        </AdminPanel>
      ) : (
        <AdminForm
          key={`${mode}:${selected?.id ?? "new"}`}
          title={operation.title}
          fields={operation.fields}
          values={mode === "add" ? {} : (operation.mapValues ? operation.mapValues(selected) : selected)}
          onSubmit={submit}
          onClose={() => admin.open("detail")}
          isSubmitting={saving}
        />
      );
  } else if (selected) {
    panel = (
      <AdminPanel title="Fiche détaillée">
        <dl className="admin-details">
          {details.map((field) => (
            <React.Fragment key={field.key}>
              <dt>{field.label}</dt>
              <dd>
                {field.render
                  ? field.render(selected)
                  : (selected[field.key] ?? "—")}
              </dd>
            </React.Fragment>
          ))}
        </dl>
        <div className="admin-form-actions">
          {editButtons.map(([key, action]) => (
            <button
              type="button"
              className="admin-text-button"
              key={key}
              disabled={saving || isDisabled(action)}
              title={isDisabled(action) ? action.reason || "Action indisponible" : undefined}
              onClick={() => admin.open(key)}
            >
              {action.label}
            </button>
          ))}
        </div>
      </AdminPanel>
    );
  } else {
    panel = (
      <AdminPanel title="Actions">
        <p>Sélectionnez une ligne pour consulter sa fiche.</p>
        <div className="admin-form-actions">
          {editButtons.map(([key, action]) => (
            <button type="button" className="admin-text-button" key={key} disabled title={action.reason || "Sélectionnez un élément"}>{action.label}</button>
          ))}
        </div>
      </AdminPanel>
    );
  }

  return (
    <AdminResourcePage
      title={title}
      description={description}
      filters={
        <>
          <input
            type="search"
            placeholder="Rechercher…"
            aria-label="Rechercher"
            value={admin.search}
            onChange={(event) => admin.changeSearch(event.target.value)}
          />
          {filters.map((filter) => (
            <select
              key={filter.key}
              aria-label={filter.label}
              value={admin.filterValues[filter.key] || ""}
              onChange={(event) =>
                admin.changeFilter(filter.key, event.target.value)
              }
            >
              <option value="">{filter.label}</option>
              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ))}
        </>
      }
      actions={
        <>
          <button
            type="button"
            className="admin-secondary"
            disabled={admin.loading || saving}
            onClick={admin.refresh}
          >
            Actualiser
          </button>
          {operations.add && (
            <button
              type="button"
              className="admin-primary"
              disabled={saving || isDisabled(operations.add, null)}
              title={isDisabled(operations.add, null) ? operations.add.reason : undefined}
              onClick={() => admin.open("add", null)}
            >
              {operations.add.label}
            </button>
          )}
        </>
      }
      table={
        <>
          {admin.loading && (
            <p className="admin-table-state" role="status">
              Chargement…
            </p>
          )}
          <DataTable
            columns={columns}
            rows={admin.visible}
            selectedId={mode === "add" ? null : selected?.id}
            onRowSelect={(row) => admin.open("detail", row)}
            disabled={saving}
          />
        </>
      }
      message={
        <>
          <AdminMessage error>{admin.error}</AdminMessage>
          <AdminMessage error>{admin.mutationError}</AdminMessage>
          <AdminMessage>{admin.message}</AdminMessage>
          {notice && <p className="admin-notice">{notice}</p>}
        </>
      }
      panel={panel}
      pagination={
        <Pagination
          currentPage={admin.currentPage}
          pageSize={admin.pageSize}
          totalItems={admin.totalItems}
          onPageChange={admin.setPage}
        />
      }
    />
  );
}
