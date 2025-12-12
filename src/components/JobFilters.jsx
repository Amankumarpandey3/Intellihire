import React from "react";

function JobFilters({ filters, onFilterChange }) {
  const handleChange = (e) => {
    onFilterChange(e.target.name, e.target.value);
  };

  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "8px",
        padding: "0.75rem 1rem",
        marginTop: "1.5rem",
        display: "flex",
        gap: "0.75rem",
        flexWrap: "wrap"
      }}
    >
      <input
        type="text"
        name="search"
        placeholder="Search by title or company"
        value={filters.search}
        onChange={handleChange}
        style={{
          flex: "1 1 200px",
          padding: "0.4rem 0.6rem",
          borderRadius: "4px",
          border: "1px solid #d1d5db"
        }}
      />
      <input
        type="text"
        name="location"
        placeholder="Location"
        value={filters.location}
        onChange={handleChange}
        style={{
          flex: "1 1 150px",
          padding: "0.4rem 0.6rem",
          borderRadius: "4px",
          border: "1px solid #d1d5db"
        }}
      />
      <select
        name="type"
        value={filters.type}
        onChange={handleChange}
        style={{
          flex: "0 0 150px",
          padding: "0.4rem 0.6rem",
          borderRadius: "4px",
          border: "1px solid #d1d5db"
        }}
      >
        <option value="">All types</option>
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
        <option value="Internship">Internship</option>
        <option value="Contract">Contract</option>
      </select>
    </div>
  );
}

export default JobFilters;
