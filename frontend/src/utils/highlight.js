export function highlightText(text, filters) {
    if (!text) return "";

    const stopWords = new Set([
        "and",
        "or",
        "with",
        "for",
        "the",
        "a",
        "an",
        "to",
        "of",
        "in",
        "on",
        "at",
        "by"
    ]);

    const keywords = [];

    Object.values(filters).forEach((value) => {
        if (!value) return;

        value
            .split(/[\s,]+/)
            .map((w) => w.trim())
            .filter(
                (w) =>
                    w.length > 1 &&
                    !stopWords.has(w.toLowerCase())
            )
            .forEach((w) => keywords.push(w));
    });

    const uniqueKeywords = [...new Set(keywords)];

    // Highlight longer keywords first
    uniqueKeywords.sort((a, b) => b.length - a.length);

    let highlighted = text;

    uniqueKeywords.forEach((word) => {
        const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const regex = new RegExp(`(${escaped})`, "gi");

        highlighted = highlighted.replace(
            regex,
            "<mark>$1</mark>"
        );
    });

    return highlighted;
}