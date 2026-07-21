import { highlightText } from "../utils/highlight";

function CandidateViewer({ profile, filters }) {
  if (!profile) return null;

  const highlightedSnippet = highlightText(profile.snippet || "", filters);

  const matches = Object.values(filters).filter(
    (value) => value && value.trim() !== ""
  );

  return (
    <div className="candidate-page">
      <div className="candidate-header">
        <div>
          <h1>{profile.name || "Unknown Candidate"}</h1>

          <p className="candidate-role">
            {profile.headline || profile.job || "Current Job Title Not Available"}
          </p>

          <p>
            <strong>🏢 Company:</strong>{" "}
            {profile.company || "Not Available"}
          </p>

          <p>
            <strong>📍 Location:</strong>{" "}
            {profile.location || "Not Available"}
          </p>
        </div>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin-btn"
        >
          View LinkedIn Profile
        </a>
      </div>

      <div className="candidate-grid">
        <div className="candidate-card">
          <h2>Profile Summary</h2>

          <p
            dangerouslySetInnerHTML={{
              __html: highlightedSnippet,
            }}
          />
        </div>

        <div className="candidate-card">
          <h2>Search Match</h2>

          <div className="match-tags">
            {matches.length > 0 ? (
              matches.map((match, index) => (
                <span key={index} className="match-tag">
                  {match}
                </span>
              ))
            ) : (
              <p>No matching filters.</p>
            )}
          </div>
        </div>

        <div className="candidate-card">
          <h2>Basic Information</h2>

          <p>
            <strong>Full Name:</strong>{" "}
            {profile.name || "Not Available"}
          </p>

          <p>
            <strong>Current Job Title:</strong>{" "}
            {profile.headline || profile.job || "Not Available"}
          </p>

          <p>
            <strong>Company:</strong>{" "}
            {profile.company || "Not Available"}
          </p>

          <p>
            <strong>Location:</strong>{" "}
            {profile.location || "Not Available"}
          </p>

          <p>
            <strong>LinkedIn:</strong>{" "}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.linkedin}
            </a>
          </p>
        </div>

        {profile.education && (
          <div className="candidate-card">
            <h2>Education</h2>
            <p>{profile.education}</p>
          </div>
        )}

        {profile.experience && profile.experience.length > 0 && (
          <div className="candidate-card">
            <h2>Experience</h2>

            <ul>
              {profile.experience.map((exp, index) => (
                <li key={index}>{exp}</li>
              ))}
            </ul>
          </div>
        )}

        {profile.skills && profile.skills.length > 0 && (
          <div className="candidate-card">
            <h2>Skills</h2>

            <div className="match-tags">
              {profile.skills.map((skill, index) => (
                <span key={index} className="match-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {profile.projects && profile.projects.length > 0 && (
          <div className="candidate-card">
            <h2>Projects</h2>

            <ul>
              {profile.projects.map((project, index) => (
                <li key={index}>{project}</li>
              ))}
            </ul>
          </div>
        )}

        {profile.certifications &&
          profile.certifications.length > 0 && (
            <div className="candidate-card">
              <h2>Certifications</h2>

              <ul>
                {profile.certifications.map((cert, index) => (
                  <li key={index}>{cert}</li>
                ))}
              </ul>
            </div>
          )}
      </div>
    </div>
  );
}

export default CandidateViewer;