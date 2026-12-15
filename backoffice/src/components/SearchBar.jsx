// inspirations :
// https://chatgpt.com/
// https://dev.to/laurentyson85/constructing-search-filter-functionality-in-react-dnd

export default function SearchBar({ search, onSearchChange }) {
  return (
    <input
      className="search-bar"
      type="search"
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
      placeholder="Rechercher..."
    />
  );
}
