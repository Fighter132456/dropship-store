/** Joins one-letter words to the next word, so a heading never ends a line on "w" or "i". */
export function nb(text: string): string {
  return text.replace(/(^|\s)([wizaouWIZAOU])\s+/g, "$1$2\u00A0");
}

/** The description as a lead sentence and the paragraphs after it; empty when there is none. Never cuts the text. */
export function splitDescription(description: string | null | undefined): { lead: string; rest: string[] } {
  const blocks = (description ?? "")
    .split(/\r?\n(?:[ \t]*\r?\n)+/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (blocks.length === 0) return { lead: "", rest: [] };
  const first = blocks[0]!;
  let cut = first;
  const re = /[.!?](?=\s|$)/g;
  for (let m = re.exec(first); m; m = re.exec(first)) {
    const head = first.slice(0, m.index + 1);
    if (head.length >= 30 && !/(^|\s)\p{L}\.$/u.test(head)) {
      cut = head;
      break;
    }
  }
  const tail = first.slice(cut.length).trim();
  return { lead: cut, rest: [...(tail ? [tail] : []), ...blocks.slice(1)] };
}

/** First sentence of a description, clipped at a word; empty when there is none. Never ends in "..", "…" or a dangling one-letter word. */
export function firstSentence(description: string | null | undefined, max = 160): string {
  let lead = splitDescription(description).lead.replace(/\s*(\.{2,}|…)+\s*$/u, "").trim();
  if (lead.length > max) {
    lead = lead.slice(0, max).replace(/\s+\S*$/, "").replace(/[\s,;:–-]+$/, "");
  }
  lead = lead.replace(/(\s+\p{L}{1,2})+$/u, (m) => (/^\s+(i|w|z|a|o|u|na|do|za|po|od|oraz|lub)$/iu.test(m.trim() ? m : "") ? "" : m)).replace(/[\s,;:–-]+$/, "");
  return lead && !/[.!?]$/.test(lead) ? `${lead}.` : lead;
}
