import { Schibsted_Grotesk, Source_Sans_3 } from "next/font/google";

// variable fonts: neither weight nor axes
const head = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-k7-head", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin", "latin-ext"], variable: "--font-k7-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Kalmo view. */
export const fontVars = `${head.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--font-k7-head)", body: "var(--font-k7-body)" };
