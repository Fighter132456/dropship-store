/** First sentence of a description, clipped; empty when there is none. */
export function firstSentence(description: string | null | undefined, max = 180): string {
  const text = (description ?? "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  const cut = text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;
  return cut.length > max ? `${cut.slice(0, max - 1).trimEnd()}…` : cut;
}

/** Paragraphs of a description, split on blank lines; a single block stays one paragraph. */
export function paragraphs(description: string | null | undefined): string[] {
  return (description ?? "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Split into groups of at most `size`. */
export function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
