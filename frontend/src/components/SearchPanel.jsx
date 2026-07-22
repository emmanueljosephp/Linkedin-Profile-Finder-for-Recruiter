import { useState } from "react";

function SearchPanel({ onSearch, onClear }) {
    const emptyFilters = {
        smartKey: "",
        name: "",
        job: "",
        company: "",
        location: "",
        industry: "",
        skills: "",
    };

    const [filters, setFilters] = useState(emptyFilters);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "smartKey") {
            setFilters((prev) => ({
                ...prev,
                smartKey: value,

                ...(value.trim() !== ""
                    ? {
                        name: "",
                        job: "",
                        company: "",
                        location: "",
                        industry: "",
                        skills: "",
                    }
                    : {}),
            }));
        } else {
            setFilters((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const handleSearch = async () => {
        setLoading(true);

        try {
            await onSearch(filters);
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setFilters(emptyFilters);

        if (onClear) {
            onClear();
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const smartMode = filters.smartKey.trim() !== "";

    return (
        <div className="search-panel">
            <h2>🤖 AI Recruiter Search</h2>
            <p className="panel-subtitle">Search Candidates</p>

            <label className="input-label">Smart Search Key</label>
            <input
                type="text"
                name="smartKey"
                value={filters.smartKey}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder="Software Engineer at Infosys with React in Hyderabad"
            />

            <button
                className="search-btn"
                onClick={handleSearch}
                disabled={loading || !smartMode}
            >
                {loading ? "Searching..." : "Search Smart Search"}
            </button>

            {loading && (
                <div className="loading-box">
                    <div className="spinner"></div>
                    <p>Searching LinkedIn profiles...</p>
                </div>
            )}

            <hr className="divider" />

            {smartMode && (
                <div className="search-info">
                    💡 Smart Search is active. Clear it to use Advanced Search
                    filters.
                </div>
            )}

            {!smartMode && (
                <>
                    <h3 className="advanced-title">Advanced Search</h3>

                    <label className="input-label">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={filters.name}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        placeholder="John Smith"
                    />

                    <label className="input-label">Job Title</label>
                    <input
                        type="text"
                        name="job"
                        value={filters.job}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        placeholder="Software Engineer"
                    />

                    <label className="input-label">Company</label>
                    <input
                        type="text"
                        name="company"
                        value={filters.company}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        placeholder="Infosys"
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
                        <option value="Information Technology">
                            Information Technology
                        </option>
                        <option value="Banking">Banking</option>
                        <option value="Finance">Finance</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Education">Education</option>
                        <option value="Telecommunications">
                            Telecommunications
                        </option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Retail">Retail</option>
                        <option value="Automotive">Automotive</option>
                        <option value="Pharmaceuticals">
                            Pharmaceuticals
                        </option>
                        <option value="Consulting">Consulting</option>
                        <option value="Media & Entertainment">
                            Media & Entertainment
                        </option>
                        <option value="Real Estate">Real Estate</option>
                        <option value="Government">Government</option>
                        <option value="E-commerce">E-commerce</option>
                    </select>

                    <label className="input-label">Skills</label>
                    <input
                        type="text"
                        name="skills"
                        value={filters.skills}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        placeholder="React, AWS, Docker"
                    />

                    <button
                        className="search-btn"
                        onClick={handleSearch}
                        disabled={loading || smartMode}
                    >
                        {loading
                            ? "Searching..."
                            : "Search Advanced Filters"}
                    </button>
                </>
            )}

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