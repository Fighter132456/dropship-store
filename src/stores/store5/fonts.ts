import { Familjen_Grotesk, Figtree } from "next/font/google";

const display = Familjen_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["500", "700"], variable: "--t5-display", display: "swap" });
const body = Figtree({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], variable: "--t5-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Glina view. */
export const fontVars = `${display.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--t5-display)", body: "var(--t5-body)" };
