/** The description as a lead sentence and the paragraphs after it; empty when there is none. Never cuts the text. */
export function splitDescription(description: string | null | undefined): { lead: string; rest: string[] } {
  const blocks = (description ?? "")
    .split(/\r?\n(?:[ \t]*\r?\n)+/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (blocks.length === 0) return { lead: "", rest: [] };
  const first = blocks[0]!;
  const cut = first.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? first;
  const tail = first.slice(cut.length).trim();
  return { lead: cut, rest: [...(tail ? [tail] : []), ...blocks.slice(1)] };
}

/** Return line only from the tenant's own `returns_days`; the fallback applies when the tenant has not set it (no code default). */
export function returnsLine(days: unknown, fallback: string | null = null): string | null {
  return typeof days === "number" && days >= 14 ? `${Math.floor(days)} dni na zwrot` : fallback;
}

/** First sentence of a description, clipped; empty when there is none. */
export function firstSentence(description: string | null | undefined, max = 160): string {
  const { lead } = splitDescription(description);
  return lead.length > max ? `${lead.slice(0, max - 1).trimEnd()}…` : lead;
}
