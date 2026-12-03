/** A headline embroidered in cross stitch: one word a row. A letter missing from the alphabet falls back to plain text. */
const ALPHABET: Record<string, string> = {
  A: "01110 10001 10001 11111 10001 10001 10001",
  D: "11110 10001 10001 10001 10001 10001 11110",
  E: "11111 10000 10000 11110 10000 10000 11111",
  "Ł": "10000 10000 10100 11000 10000 10000 11111",
  M: "10001 11011 10101 10101 10001 10001 10001",
  N: "10001 11001 11001 10101 10011 10011 10001",
  O: "01110 10001 10001 10001 10001 10001 01110",
  P: "11110 10001 10001 11110 10000 10000 10000",
  ".": "0 0 0 0 0 1 1",
};

function row(word: string) {
  let x = 0;
  const crosses: string[] = [];
  for (const letter of word) {
    const lines = ALPHABET[letter]!.split(" ");
    lines.forEach((line, y) =>
      [...line].forEach((cell, i) => {
        if (cell === "1") crosses.push(`M${(x + i) * 10 + 1.5} ${y * 10 + 1.5}l7 7m0-7l-7 7`);
      }),
    );
    x += lines[0]!.length + 1;
  }
  return { path: crosses.join(""), width: (x - 1) * 10 };
}

export function Stitched({ text }: { text: string }) {
  const words = text.toLocaleUpperCase("pl").split(/\s+/).filter(Boolean);
  if (!words.every((word) => [...word].every((letter) => ALPHABET[letter]))) return <>{text}</>;
  const rows = words.map(row);
  const width = Math.max(...rows.map((r) => r.width));
  return (
    <>
      <span className="sr-only">{text}</span>
      <svg viewBox={`0 0 ${width} ${rows.length * 90 - 20}`} aria-hidden="true" className="block h-auto w-full">
        {rows.map((r, i) => (
          <path key={i} d={r.path} transform={`translate(${(width - r.width) / 2} ${i * 90})`} stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        ))}
      </svg>
    </>
  );
}
