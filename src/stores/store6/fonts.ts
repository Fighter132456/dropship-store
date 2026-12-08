import { DM_Serif_Display, Inter } from "next/font/google";

const display = DM_Serif_Display({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-lad-heading", display: "swap" });
const body = Inter({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-lad-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Ład view. */
export const fontVars = `${display.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--font-lad-heading)", body: "var(--font-lad-body)" };
