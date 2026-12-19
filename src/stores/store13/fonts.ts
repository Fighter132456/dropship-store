import { Anybody, Figtree } from "next/font/google";

// Anybody is a variable font: width axis, no `weight` (next/font refuses both)
const head = Anybody({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--p13-head", display: "swap" });
const body = Figtree({ subsets: ["latin", "latin-ext"], weight: ["400", "600", "700", "800"], variable: "--p13-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Puco view. */
export const fontVars = `${head.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--p13-head)", body: "var(--p13-body)" };
