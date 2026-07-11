import React from "react";

const Search = ({ search, setSearch, setSortKey, sortOrder, setSortOrder, sortKey }) => {
  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  return (
    <div className="w-full mt-4 mb-6">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
        {/* Search Input */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-5 py-3 text-sm border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 transition-all duration-200"
          placeholder="🔍 Search products..."
        />

        {/* Sort Buttons */}
        <div className="flex flex-wrap gap-3">
          <SortButton
            label="Created At"
            sortKey={sortKey}
            currentKey="createdAt"
            sortOrder={sortOrder}
            onClick={() => handleSort("createdAt")}
          />
          <SortButton
            label="Updated At"
            sortKey={sortKey}
            currentKey="updatedAt"
            sortOrder={sortOrder}
            onClick={() => handleSort("updatedAt")}
          />
        </div>
      </div>
    </div>
  );
};

const SortButton = ({ label, sortKey, currentKey, sortOrder, onClick }) => {
  const isActive = sortKey === currentKey;
  const arrow = isActive ? (sortOrder === "asc" ? "↑" : "↓") : "";

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-xl shadow-sm transition-all duration-150 bg-gray-100 text-gray-800 hover:bg-gray-200"
    >
      {label} {arrow}
    </button>
  );
};

export default Search;
