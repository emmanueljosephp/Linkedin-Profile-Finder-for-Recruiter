import { useState } from "react";
import ProfileCard from "./ProfileCard";
import CandidateViewer from "./CandidateViewer";

function ResultsPanel({ profiles, filters }) {
  const [selectedProfile, setSelectedProfile] = useState(null);

  return (
    <div className="results-panel">

      <h2>
        {profiles.length > 0
          ? `${profiles.length} Profiles Found`
          : "Search Results"}
      </h2>

      <div className="results-container">

        <div className="profile-list">
          {profiles.length === 0 ? (
            <p>No profiles found.</p>
          ) : (
            profiles.map((profile, index) => (
              <ProfileCard
                key={index}
                profile={profile}
                onSelect={setSelectedProfile}
              />
            ))
          )}
        </div>

        {selectedProfile && (
          <div className="overlay">

            <div className="overlay-content">

              <button
                className="back-btn"
                onClick={() => setSelectedProfile(null)}
              >
                ← Back to Results
              </button>

              <CandidateViewer
                profile={selectedProfile}
                filters={filters}
              />

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default ResultsPanel;