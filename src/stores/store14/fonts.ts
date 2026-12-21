import { Archivo, Figtree } from "next/font/google";

// Archivo is a variable font: width axis, no `weight` (next/font refuses both)
const head = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--k14-head", display: "swap" });
const body = Figtree({ subsets: ["latin", "latin-ext"], weight: ["400", "600", "700"], variable: "--k14-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Kubik view. */
export const fontVars = `${head.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--k14-head)", body: "var(--k14-body)" };
