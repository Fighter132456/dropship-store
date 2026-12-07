import { Familjen_Grotesk, Manrope } from "next/font/google";

const heading = Familjen_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["500"], variable: "--t4-heading", display: "swap" });
const body = Manrope({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "700"], variable: "--t4-body", display: "swap" });

/** Class names that define both font variables; put on the root element of every Tala view. */
export const fontVars = `${heading.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same two fonts. */
export const fonts = { className: fontVars, heading: "var(--t4-heading)", body: "var(--t4-body)" };
