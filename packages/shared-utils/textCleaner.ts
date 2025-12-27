export function cleanText(text) {
  if (!text) return "";
  return text
    .toLowerCase()
    .replace(/[^a-zA-Z0-9, ]/g, "")
    .trim();
}
