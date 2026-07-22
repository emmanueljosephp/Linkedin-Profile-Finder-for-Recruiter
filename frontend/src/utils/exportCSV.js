export function exportFavoritesToCSV(favorites) {
    if (!favorites.length) {
        alert("No favorite candidates to export.");
        return;
    }

    const headers = [
        "Name",
        "Headline",
        "Company",
        "Location",
        "LinkedIn",
    ];

    const rows = favorites.map((profile) => [
        profile.name || "",
        profile.headline || profile.job || "",
        profile.company || "",
        profile.location || "",
        profile.linkedin || "",
    ]);

    const csvContent = [
        headers,
        ...rows,
    ]
        .map((row) =>
            row
                .map((field) => `"${String(field).replace(/"/g, '""')}"`)
                .join(",")
        )
        .join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "favorite_candidates.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}