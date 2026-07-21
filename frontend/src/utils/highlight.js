export function highlightText(text, filters) {
  if (!text) return "";

  let highlighted = text;

  Object.values(filters).forEach((keyword) => {
    if (keyword && keyword.trim() !== "") {
      const escapedKeyword = keyword.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const regex = new RegExp(`(${escapedKeyword})`, "gi");

      highlighted = highlighted.replace(
        regex,
        "<mark>$1</mark>"
      );
    }
  });

  return highlighted;
}