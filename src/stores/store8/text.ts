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
  const lead = withoutCatalogueNote([splitDescription(description).lead])[0] ?? "";
  return lead.length > max ? `${lead.slice(0, max - 1).trimEnd()}…` : lead;
}

/** One clean delivery-and-returns sentence: no doubled label, no doubled full stop. */
export function deliveryReturnsLine(delivery: string | null, returns: string | null): string {
  const clean = (s: string) => s.trim().replace(/[.\s]+$/, "");
  const d = delivery ? clean(delivery) : "";
  const dl = d ? (/^dostawa\b/i.test(d) ? d : `Dostawa: ${d}`) : "";
  const parts = [dl, returns ? clean(returns) : ""].filter(Boolean);
  return parts.length ? `${parts.join(", ")}.` : "";
}

/** Drops the catalogue-name remark about hand washing (not a verified product fact). */
export function withoutCatalogueNote(paras: string[]): string[] {
  const note = /Nazwa produktu w katalogu podaje mycie ręczne\.?/gi;
  // supplier-card leftovers: "(dane dostawcy)", "wg dostawcy", "około" before a size
  const supplier = /\s*\([^()]*dostawc[^()]*\)|\b(?:wg|według|od|z)\s+(?:karty\s+|danych\s+|katalogu\s+)?dostawcy,?\s*|\bdane\s+(?:od\s+)?dostawcy:?\s*/gi;
  const approx = /\b(?:około|ok\.)\s+(?=\d)/gi;
  return paras
    .map((p) => p.replace(note, "").replace(supplier, "").replace(approx, "").replace(/\s+/g, " ").replace(/\s+([.,;:])/g, "$1").trim())
    .map((p) => p.replace(/(^|[.!?]\s+)[^.!?]*dostawc[^.!?]*[.!?]?\s*/gi, "$1").trim())
    .filter(Boolean);
}
