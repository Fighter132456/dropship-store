import { Source_Sans_3, Young_Serif } from "next/font/google";

const display = Young_Serif({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-store7-heading", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin", "latin-ext"], weight: ["400", "600", "700"], variable: "--font-store7-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Kalmo view. */
export const fontVars = `${display.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--font-store7-heading)", body: "var(--font-store7-body)" };
