// Shortens text to at most `max` characters without splitting a word.
// Prefers the last sentence end that fits; otherwise the last word boundary.
// Returns "" when not even one whole word fits.
export function cutSnippet(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) {
    return clean;
  }
  if (max <= 0) {
    return "";
  }

  let sentenceEnd = -1;
  for (let i = 0; i < max; i++) {
    if (/[.!?]/.test(clean[i]) && clean[i + 1] === " ") {
      sentenceEnd = i + 1;
    }
  }
  if (sentenceEnd > 0) {
    return clean.slice(0, sentenceEnd);
  }

  const wordEnd = clean.lastIndexOf(" ", max);
  if (wordEnd <= 0) {
    return "";
  }
  return clean.slice(0, wordEnd).replace(/[\s,;:\-–—]+$/, "");
}
