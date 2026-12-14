import { useState } from "react";
import filterData from "../utils/filterData";

export default function useSearch(rows, searchKeys) {
  const [search, setSearch] = useState("");

  const filteredRows = filterData(rows, search, searchKeys);

  return {
    search,
    setSearch,
    filteredRows,
  };
}
