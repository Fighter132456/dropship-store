import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], weight: ["500", "700"], variable: "--t4-display", display: "swap" });
const body = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], variable: "--t4-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["500"], variable: "--t4-mono", display: "swap" });

/** Class names that define the three font variables; put on the root element of every Tala view. */
export const fontVars = `${display.variable} ${body.variable} ${mono.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--t4-display)", body: "var(--t4-body)" };
