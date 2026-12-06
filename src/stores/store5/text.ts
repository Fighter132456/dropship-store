/** First sentence of a description, clipped; empty when there is none. */
export function firstSentence(description: string | null | undefined, max = 160): string {
  const text = (description ?? "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  const cut = text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;
  return cut.length > max ? `${cut.slice(0, max - 1).trimEnd()}…` : cut;
}

/** Paragraphs of a description, split on blank lines; a single block stays one paragraph. */
export function paragraphs(description: string | null | undefined): string[] {
  return (description ?? "")
    .split(/\r?\n(?:[ \t]*\r?\n)+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Tones taken from the pictures of this catalogue, applied in catalogue order (a fourth product starts again). Retune them when the range changes. */
export const TONES = ["#1c2331", "#0e4540", "#34312e"] as const;
export const tone = (index: number): string => TONES[index % TONES.length]!;
