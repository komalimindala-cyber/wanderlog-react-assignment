const SearchBar = ({
  search,
  setSearch
}) => {
  return (
    <div className="search-container">
      <input
        type="search"
        placeholder="Search Countries..."
        value={search}
        onChange={e =>
          setSearch(e.target.value)
        }
      />
    </div>
  );
};

export default SearchBar;