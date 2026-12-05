import { Fraunces, Manrope } from "next/font/google";

const display = Fraunces({ subsets: ["latin", "latin-ext"], weight: ["300", "400"], variable: "--t4-display", display: "swap" });
const body = Manrope({ subsets: ["latin", "latin-ext"], weight: ["400", "600", "700"], variable: "--t4-body", display: "swap" });

/** Class names that define both font variables; put on the root element of every Tala view. */
export const fontVars = `${display.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same two fonts. */
export const fonts = { className: fontVars, heading: "var(--t4-display)", body: "var(--t4-body)" };
