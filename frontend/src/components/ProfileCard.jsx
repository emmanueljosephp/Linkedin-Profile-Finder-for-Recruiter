import { highlightText } from "../utils/highlight";

function ProfileCard({
    profile,
    onSelect,
    selected,
    filters,
    favorites,
    toggleFavorite,
}) {
    const safeProfile = profile || {};

    const isFavorite = favorites?.some(
        (p) => p.linkedin === safeProfile.linkedin
    );

    const avatarColors = [
        "#2563eb",
        "#16a34a",
        "#dc2626",
        "#9333ea",
        "#ea580c",
        "#0891b2",
    ];

    const avatarIndex =
        ((safeProfile.name || "A").charCodeAt(0) || 65) %
        avatarColors.length;

    const snippet =
        safeProfile.snippet ||
        safeProfile.summary ||
        safeProfile.about ||
        "No profile summary available.";

    return (
        <div
            className={`profile-card ${selected ? "selected-card" : ""}`}
            onClick={() => onSelect(safeProfile)}
        >
            <button
                className="favorite-btn"
                onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(safeProfile);
                }}
            >
                {isFavorite ? "⭐" : "☆"}
            </button>

            <div className="profile-card-top">
                <div
                    className="profile-avatar"
                    style={{
                        backgroundColor: avatarColors[avatarIndex],
                    }}
                >
                    {(safeProfile.name || "?")
                        .charAt(0)
                        .toUpperCase()}
                </div>

                <div className="profile-info">
                    <h3
                        dangerouslySetInnerHTML={{
                            __html: highlightText(
                                safeProfile.name || "Unknown Candidate",
                                filters
                            ),
                        }}
                    />

                    <p
                        className="headline"
                        dangerouslySetInnerHTML={{
                            __html: highlightText(
                                safeProfile.headline ||
                                    safeProfile.job ||
                                    "Professional",
                                filters
                            ),
                        }}
                    />

                    <p
                        className="company"
                        dangerouslySetInnerHTML={{
                            __html:
                                "🏢 " +
                                highlightText(
                                    safeProfile.company ||
                                        "Not Available",
                                    filters
                                ),
                        }}
                    />

                    <p
                        className="location"
                        dangerouslySetInnerHTML={{
                            __html:
                                "📍 " +
                                highlightText(
                                    safeProfile.location ||
                                        "Location Not Available",
                                    filters
                                ),
                        }}
                    />
                </div>
            </div>

            <div className="profile-summary">
                <p
                    dangerouslySetInnerHTML={{
                        __html: highlightText(
                            snippet.length > 180
                                ? snippet.substring(0, 180) + "..."
                                : snippet,
                            filters
                        ),
                    }}
                />
            </div>

            <div className="matched-keywords">
                <strong>Matched Keywords</strong>

                <div className="match-tags">
                    {Object.values(filters || {})
                        .join(" ")
                        .split(/[\s,]+/)
                        .filter((word) => word.length > 1)
                        .map((word, index) => {
                            const searchableText = [
                                safeProfile.name,
                                safeProfile.headline,
                                safeProfile.job,
                                safeProfile.company,
                                safeProfile.location,
                                safeProfile.snippet,
                                ...(safeProfile.skills || []),
                            ]
                                .filter(Boolean)
                                .join(" ")
                                .toLowerCase();

                            if (
                                !searchableText.includes(
                                    word.toLowerCase()
                                )
                            ) {
                                return null;
                            }

                            return (
                                <span
                                    key={index}
                                    className="match-tag"
                                >
                                    {word}
                                </span>
                            );
                        })}
                </div>
            </div>

            <div className="profile-footer">
                <a
                    href={safeProfile.linkedin || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkedin-btn"
                    onClick={(e) => e.stopPropagation()}
                >
                    View LinkedIn
                </a>
            </div>
        </div>
    );
}

export default ProfileCard;