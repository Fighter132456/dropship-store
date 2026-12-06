import { DM_Sans, Newsreader } from "next/font/google";

const display = Newsreader({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], axes: ["opsz"], variable: "--font-glina-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "700"], variable: "--font-glina-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Glina view. */
export const fontVars = `${display.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--font-glina-display)", body: "var(--font-glina-body)" };
