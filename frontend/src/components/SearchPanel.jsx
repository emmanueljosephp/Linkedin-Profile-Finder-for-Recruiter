import { useState } from "react";

function SearchPanel({ onSearch }) {
  const [filters, setFilters] = useState({
    name: "",
    job: "",
    company: "",
    location: "",
    industry: "",
    skills: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = async () => {
    setLoading(true);
    await onSearch(filters);
    setLoading(false);
  };

  const handleClear = () => {
    const emptyFilters = {
      name: "",
      job: "",
      company: "",
      location: "",
      industry: "",
      skills: "",
    };

    setFilters(emptyFilters);
    onSearch(emptyFilters);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search-panel">
      <h2>Search Filters</h2>

      <label className="input-label">Name</label>
      <input
        type="text"
        name="name"
        value={filters.name}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="John Smith"
      />

      <label className="input-label">Job Title / Designation</label>
      <input
        type="text"
        name="job"
        value={filters.job}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Software Engineer"
      />

      <label className="input-label">Company Name</label>
      <input
        type="text"
        name="company"
        value={filters.company}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="TCS"
      />

      <label className="input-label">Location</label>
      <input
        type="text"
        name="location"
        value={filters.location}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Hyderabad"
      />

      <label className="input-label">Industry</label>
      <select
        name="industry"
        value={filters.industry}
        onChange={handleChange}
      >
        <option value="">Select Industry</option>
        <option value="Information Technology">Information Technology</option>
        <option value="Banking">Banking</option>
        <option value="Finance">Finance</option>
        <option value="Healthcare">Healthcare</option>
        <option value="Education">Education</option>
        <option value="Telecommunications">Telecommunications</option>
        <option value="Manufacturing">Manufacturing</option>
        <option value="Retail">Retail</option>
        <option value="Automotive">Automotive</option>
        <option value="Pharmaceuticals">Pharmaceuticals</option>
        <option value="Consulting">Consulting</option>
        <option value="Media & Entertainment">Media & Entertainment</option>
        <option value="Real Estate">Real Estate</option>
        <option value="Government">Government</option>
        <option value="E-commerce">E-commerce</option>
      </select>

      <label className="input-label">Keywords or Skills</label>
      <input
        type="text"
        name="skills"
        value={filters.skills}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="React, Java"
      />

      <button onClick={handleSearch} disabled={loading}>
        {loading ? "Searching..." : "Search Profiles"}
      </button>

      <button
        className="clear-btn"
        onClick={handleClear}
        disabled={loading}
      >
        Clear Filters
      </button>
    </div>
  );
}

export default SearchPanel;