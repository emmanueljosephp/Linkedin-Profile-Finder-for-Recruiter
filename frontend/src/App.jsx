import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchPanel from "./components/SearchPanel";
import ResultsPanel from "./components/ResultsPanel";
import { searchProfiles } from "./services/api";
import "./App.css";

function App() {
  const [profiles, setProfiles] = useState([]);
  const [toast, setToast] = useState("");

  const [filters, setFilters] = useState({
    smartKey: "",
    name: "",
    job: "",
    company: "",
    location: "",
    industry: "",
    skills: "",
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState("results");

  // 🌙 Dark Mode State
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // 🌙 Save Theme
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleFavorite = (profile) => {
    setFavorites((prev) => {
      const exists = prev.some(
        (p) => p.linkedin === profile.linkedin
      );

      if (exists) {
        return prev.filter(
          (p) => p.linkedin !== profile.linkedin
        );
      }

      return [...prev, profile];
    });
  };

  const clearFavorites = () => {
    if (
      window.confirm(
        "Are you sure you want to remove all favorites?"
      )
    ) {
      setFavorites([]);
    }
  };

  // 🌙 Toggle Theme
  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 3000);
  };

  const handleSearch = async (searchFilters) => {
    setFilters(searchFilters);

    const hasInput = Object.values(searchFilters).some(
      (value) => value.trim() !== ""
    );

    if (!hasInput) {
      setProfiles([]);
      setActiveTab("results");
      showToast("Please enter at least one search criterion.");
      return;
    }

    try {
      const results = await searchProfiles(searchFilters);

      console.log("Results from API:", results);
      console.log("Results length:", results.length);

      setProfiles(results);
      setActiveTab("results");

      if (results.length === 0) {
        showToast("No LinkedIn profiles matched your search.");
      }
    } catch (error) {
      console.error(error);
      setProfiles([]);
      showToast("Unable to fetch profiles. Please try again.");
    }
  };
  return (
    <div className="app">
      <Header
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <div className="main-layout">
        <SearchPanel
          onSearch={handleSearch}
          onClear={() => {
            setProfiles([]);
          }}
        />

        <ResultsPanel
          profiles={profiles}
          filters={filters}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          clearFavorites={clearFavorites}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>

      {toast && (
        <div className="toast">
          ❌ {toast}
        </div>
      )}

      <footer className="footer">
        <h3>LinkedIn Profile Finder</h3>
        <p>Powered by React • FastAPI • SerpAPI</p>
      </footer>

    </div>
  );
}

export default App;