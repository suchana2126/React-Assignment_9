function SearchBar({ search, setSearch }) {
  return (
    <div className="search-container">
      <span className="search-icon">⌕</span>

      <input
        type="text"
        placeholder="Search blogs by title, content or keyword..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search blogs"
      />

      {search && (
        <button
          type="button"
          className="clear-search"
          onClick={() => setSearch("")}
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;