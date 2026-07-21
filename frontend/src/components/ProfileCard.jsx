function ProfileCard({ profile, onSelect, isSelected }) {
  return (
    <div
      className={`profile-card ${isSelected ? "selected-card" : ""}`}
      onClick={() => onSelect(profile)}
    >
      <div className="profile-header">
        <div>
          <h3>{profile.name || "Unknown Candidate"}</h3>

          <p className="job-title">
            <strong>💼 Job Title:</strong>{" "}
            {profile.headline || profile.job || "Not Available"}
          </p>

          <p className="company">
            <strong>🏢 Company:</strong>{" "}
            {profile.company || "Not Available"}
          </p>

          <p className="location">
            <strong>📍 Location:</strong>{" "}
            {profile.location || "Not Available"}
          </p>
        </div>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin-btn"
          onClick={(e) => e.stopPropagation()}
        >
          LinkedIn
        </a>
      </div>

      <div className="profile-summary">
        <p>{profile.snippet || "No summary available."}</p>
      </div>
    </div>
  );
}

export default ProfileCard;