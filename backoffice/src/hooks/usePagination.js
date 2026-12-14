import { useState } from "react";

export default function usePagination(rows, pageSize = 5) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const paginatedRows = rows.slice(startIndex, endIndex);

  return {
    currentPage,
    setCurrentPage,
    totalPages,
    paginatedRows,
  };
}
