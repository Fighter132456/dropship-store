import { Bitter, Source_Sans_3 } from "next/font/google";

const display = Bitter({ subsets: ["latin", "latin-ext"], weight: ["500", "700"], variable: "--k-heading", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin", "latin-ext"], weight: ["400", "600", "700"], variable: "--k-body", display: "swap" });

/** Class names that define both font variables; put on the root element of every Kreska view. */
export const fontVars = `${display.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same two fonts. */
export const fonts = { className: fontVars, heading: "var(--k-heading)", body: "var(--k-body)" };
