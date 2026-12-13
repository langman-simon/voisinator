// inspirations :
// https://chatgpt.com/

export default function filterData(rows, search, searchKeys) {
  const query = search.toLowerCase().trim();

  return rows.filter((row) =>
    searchKeys.some((key) =>
      String(row[key] ?? "")
        .toLowerCase()
        .includes(query),
    ),
  );
}
