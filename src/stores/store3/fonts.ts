import { Fraunces, Source_Sans_3 } from "next/font/google";

const display = Fraunces({ subsets: ["latin", "latin-ext"], weight: ["600", "700"], variable: "--t3-display", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin", "latin-ext"], weight: ["400", "600", "700"], variable: "--t3-body", display: "swap" });

/** Class names that define both font variables; put on the root element of every Rytm view. */
export const fontVars = `${display.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same two fonts. */
export const fonts = { className: fontVars, heading: "var(--t3-display)", body: "var(--t3-body)" };
