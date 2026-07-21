import { useState } from "react";
import Header from "./components/Header";
import SearchPanel from "./components/SearchPanel";
import ResultsPanel from "./components/ResultsPanel";
import { searchProfiles } from "./services/api";
import "./App.css";

function App() {
  const [profiles, setProfiles] = useState([]);

  const [filters, setFilters] = useState({
    name: "",
    job: "",
    company: "",
    location: "",
    industry: "",
    skills: "",
  });

  const handleSearch = async (searchFilters) => {
    setFilters(searchFilters);

    const results = await searchProfiles(searchFilters);

    setProfiles(results);
  };

  return (
    <div className="app">
      <Header />

      <div className="main-container">
        <SearchPanel onSearch={handleSearch} />

        <ResultsPanel
          profiles={profiles}
          filters={filters}
        />
      </div>
    </div>
  );
}

export default App;