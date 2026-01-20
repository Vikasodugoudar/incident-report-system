import React from "react";

const SearchFilter = ({ search, setSearch, filter, setFilter }) => {
  return (
    <div className="search-filter">
      <input
        placeholder="🔍 Search incidents..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">All Status</option>
        <option>Open</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>
    </div>
  );
};

export default SearchFilter;
