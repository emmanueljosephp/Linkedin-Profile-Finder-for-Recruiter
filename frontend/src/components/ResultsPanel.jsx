import { useState, useEffect } from "react";
import ProfileCard from "./ProfileCard";
import CandidateViewer from "./CandidateViewer";
import { exportFavoritesToCSV } from "../utils/exportCSV";

function ResultsPanel({
    profiles,
    filters,
    favorites,
    toggleFavorite,
    activeTab,
    setActiveTab,
}) {
    const [selectedProfile, setSelectedProfile] = useState(null);
    const [visibleCount, setVisibleCount] = useState(20);


    // Display search results or favorites depending on active tab
    const displayedProfiles =
        activeTab === "results" ? profiles : favorites;


    useEffect(() => {
        setSelectedProfile(null);
        setVisibleCount(20);
    }, [profiles, favorites, activeTab]);

    return (
        <div className="results-panel">
            <div className="results-header">
                <div className="results-title">
                    <h2>
                        {activeTab === "results"
                            ? "Candidate Results"
                            : "⭐ Favorite Candidates"}
                    </h2>

                    <span className="results-count">
                        {displayedProfiles.length} Candidate
                        {displayedProfiles.length !== 1 ? "s" : ""} Found
                    </span>
                </div>

                <div className="results-tabs">
                    <button
                        className={
                            activeTab === "results"
                                ? "active-tab"
                                : ""
                        }
                        onClick={() => setActiveTab("results")}
                    >
                        Results ({profiles.length})
                    </button>

                    <button
                        className={
                            activeTab === "favorites"
                                ? "active-tab"
                                : ""
                        }
                        onClick={() => setActiveTab("favorites")}
                    >
                        ⭐ Favorites ({favorites.length})
                    </button>

                    {activeTab === "favorites" && favorites.length > 0 && (
                        <button
                            className="export-btn"
                            onClick={() => exportFavoritesToCSV(favorites)}
                        >
                            📄 Export CSV
                        </button>
                    )}

                </div>
            </div>

            {displayedProfiles.length === 0 ? (
                <div className="empty-results">
                    {activeTab === "results" ? (
                        <>
                            <h3>🔍 No LinkedIn profiles found</h3>

                            <p>
                                Try changing your search criteria or using fewer
                                filters.
                            </p>
                        </>
                    ) : (
                        <>
                            <h3>⭐ No favorite candidates yet</h3>

                            <p>
                                Click the ☆ icon on any profile to save it here.
                            </p>
                        </>
                    )}
                </div>
            ) : (
                <div className="results-container">
                    {!selectedProfile ? (
                        <>

                            <div className="profile-list">
                                {displayedProfiles.slice(0, visibleCount)
                                    .map((profile, index) => (
                                        <ProfileCard
                                            key={profile.linkedin || index}
                                            profile={profile}
                                            filters={filters}
                                            onSelect={setSelectedProfile}
                                            selected={
                                                selectedProfile?.linkedin ===
                                                profile.linkedin
                                            }
                                            favorites={favorites}
                                            toggleFavorite={toggleFavorite}
                                        />
                                    ))}

                                {visibleCount < displayedProfiles.length && (
                                    <button
                                        className="load-more-btn"
                                        onClick={() =>
                                            setVisibleCount((count) => count + 20)
                                        }
                                    >
                                        Load More
                                    </button>
                                )}
                            </div>
                        </>
                    ) : (
                        <CandidateViewer
                            profile={selectedProfile}
                            filters={filters}
                            onBack={() => setSelectedProfile(null)}
                        />
                    )}
                </div>
            )}
        </div>
    );
}

export default ResultsPanel;