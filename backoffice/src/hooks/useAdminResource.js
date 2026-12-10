import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const normalize = (value) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export default function useAdminResource(
  resource,
  searchKeys,
  filters = [],
  pageSize = 10,
) {
  const dispatch = useDispatch();
  const state = useSelector((store) => store[resource.name]);
  const [search, setSearch] = useState("");
  const [filterValues, setFilterValues] = useState({});
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [mode, setMode] = useState("detail");
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const request = dispatch(resource.load());
    return () => request.abort();
  }, [dispatch, resource]);

  const query = normalize(search.trim());
  const filtered = state.items.filter(
    (item) =>
      searchKeys.some((key) => normalize(item[key]).includes(query)) &&
      filters.every(
        (filter) =>
          !filterValues[filter.key] ||
          String(item[filter.key]) === filterValues[filter.key],
      ),
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const selected = state.items.find((item) => item.id === selectedId);

  function changeSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function changeFilter(key, value) {
    setFilterValues((previous) => ({ ...previous, [key]: value }));
    setPage(1);
  }

  function open(nextMode, row = selected) {
    if (state.saving) return;
    dispatch(resource.clearMutationError());
    setMessage(null);
    setSelectedId(row?.id ?? null);
    setMode(nextMode);
  }

  async function save(operation, successMessage, remove = false) {
    setMessage(null);
    const success = await dispatch(resource.mutate(operation));

    if (success) {
      setMode("detail");
      if (remove) setSelectedId(null);
      setMessage(success.refreshed ? successMessage : `${successMessage} Le rechargement a échoué ; utilisez Actualiser.`);
    }

    return success;
  }

  return {
    ...state,
    search,
    filterValues,
    changeSearch,
    changeFilter,
    currentPage,
    pageSize,
    totalItems: filtered.length,
    visible,
    setPage,
    selected,
    mode,
    message,
    open,
    save,
    refresh: () => dispatch(resource.load()),
  };
}
