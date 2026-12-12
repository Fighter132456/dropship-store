import { Manrope, Unbounded } from "next/font/google";

// variable fonts: neither weight nor axes
const head = Unbounded({ subsets: ["latin", "latin-ext"], variable: "--font-store9-heading", display: "swap" });
const body = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-store9-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Opora view. */
export const fontVars = `${head.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--font-store9-heading)", body: "var(--font-store9-body)" };
