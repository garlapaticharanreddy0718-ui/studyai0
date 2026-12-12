import { useState, useEffect } from "react";

function SearchBar({ onSearch }) {
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchText);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search tasks..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
    />
  );
}

export default SearchBar;
