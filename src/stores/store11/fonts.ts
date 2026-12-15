import { Sora, Source_Serif_4 } from "next/font/google";

const head = Sora({ subsets: ["latin", "latin-ext"], weight: ["600", "700", "800"], variable: "--t-head", display: "swap" });
const body = Source_Serif_4({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--t-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Tabula view. */
export const fontVars = `${head.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--t-head)", body: "var(--t-body)" };
