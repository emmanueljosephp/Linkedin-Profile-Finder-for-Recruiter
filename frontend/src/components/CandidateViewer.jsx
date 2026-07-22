import { highlightText } from "../utils/highlight";
import { FaLinkedin } from "react-icons/fa";

function CandidateViewer({ profile, filters, onBack }) {
    if (!profile) return null;

    const about =
        profile.about ||
        profile.summary ||
        profile.bio ||
        profile.snippet ||
        "No summary available.";

    return (
        <div className="candidate-viewer">

            <button className="back-btn" onClick={onBack}>
                ← Back to Candidates
            </button>

            {/* ===========================
                HEADER
            =========================== */}

            <div className="candidate-header">

                <div className="candidate-avatar">

                    {profile.image ? (
                        <img
                            src={profile.image}
                            alt={profile.name}
                        />
                    ) : (
                        (profile.name || "?")
                            .charAt(0)
                            .toUpperCase()
                    )}

                </div>

                <div className="candidate-details">

                    <div className="candidate-name-row">

                        <h1
                            dangerouslySetInnerHTML={{
                                __html: highlightText(
                                    profile.name || "Unknown Candidate",
                                    filters
                                ),
                            }}
                        />

                        {profile.linkedin && (
                            <a
                                href={profile.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="linkedin-logo"
                                title="Visit LinkedIn Profile"
                            >
                                <FaLinkedin
                                    size={34}
                                    color="#0A66C2"
                                />
                            </a>
                        )}

                    </div>

                    <h3
                        className="candidate-role"
                        dangerouslySetInnerHTML={{
                            __html: highlightText(
                                profile.headline ||
                                    profile.job ||
                                    "Professional",
                                filters
                            ),
                        }}
                    />

                    <div className="candidate-basic-info">

                        <div className="info-row">
                            <strong>Company</strong>

                            <span
                                dangerouslySetInnerHTML={{
                                    __html: highlightText(
                                        profile.company ||
                                            "Company Not Available",
                                        filters
                                    ),
                                }}
                            />
                        </div>

                        <div className="info-row">
                            <strong>Location</strong>

                            <span
                                dangerouslySetInnerHTML={{
                                    __html: highlightText(
                                        profile.location ||
                                            "Location Not Available",
                                        filters
                                    ),
                                }}
                            />
                        </div>

                    </div>

                    <div className="candidate-section">

                        <h2>About</h2>

                        <div
                            className="about-text"
                            dangerouslySetInnerHTML={{
                                __html: highlightText(
                                    about,
                                    filters
                                ),
                            }}
                        />

                    </div>

                </div>

            </div>

            {/* ===========================
                EDUCATION
            =========================== */}

            {profile.education && (
                <div className="candidate-section">

                    <h2>Education</h2>

                    <p
                        dangerouslySetInnerHTML={{
                            __html: highlightText(
                                profile.education,
                                filters
                            ),
                        }}
                    />

                </div>
            )}

            {/* ===========================
                EXPERIENCE
            =========================== */}

            {profile.experience?.length > 0 && (
                <div className="candidate-section">

                    <h2>Experience</h2>

                    <ul className="candidate-list">

                        {profile.experience.map((exp, index) => (
                            <li
                                key={index}
                                dangerouslySetInnerHTML={{
                                    __html: highlightText(
                                        exp,
                                        filters
                                    ),
                                }}
                            />
                        ))}

                    </ul>

                </div>
            )}

            {/* ===========================
                SKILLS
            =========================== */}

            {profile.skills?.length > 0 && (
                <div className="candidate-section">

                    <h2>Skills</h2>

                    <div className="match-tags">

                        {profile.skills.map((skill, index) => (
                            <span
                                key={index}
                                className="match-tag"
                                dangerouslySetInnerHTML={{
                                    __html: highlightText(
                                        skill,
                                        filters
                                    ),
                                }}
                            />
                        ))}

                    </div>

                </div>
            )}

            {/* ===========================
                PROJECTS
            =========================== */}

            {profile.projects?.length > 0 && (
                <div className="candidate-section">

                    <h2>Projects</h2>

                    <ul className="candidate-list">

                        {profile.projects.map((project, index) => (
                            <li
                                key={index}
                                dangerouslySetInnerHTML={{
                                    __html: highlightText(
                                        project,
                                        filters
                                    ),
                                }}
                            />
                        ))}

                    </ul>

                </div>
            )}

            {/* ===========================
                CERTIFICATIONS
            =========================== */}

            {profile.certifications?.length > 0 && (
                <div className="candidate-section">

                    <h2>Certifications</h2>

                    <ul className="candidate-list">

                        {profile.certifications.map((cert, index) => (
                            <li
                                key={index}
                                dangerouslySetInnerHTML={{
                                    __html: highlightText(
                                        cert,
                                        filters
                                    ),
                                }}
                            />
                        ))}

                    </ul>

                </div>
            )}

            {/* ===========================
                LINKEDIN
            =========================== */}

            <div className="candidate-section">

                <h2>LinkedIn</h2>

                {profile.linkedin ? (
                    <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="linkedin-link"
                    >
                        {profile.linkedin}
                    </a>
                ) : (
                    <p>Profile Not Available</p>
                )}

            </div>

        </div>
    );
}

export default CandidateViewer;