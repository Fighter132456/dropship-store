import { Epilogue, Figtree } from "next/font/google";

// variable fonts: neither weight nor axes
const head = Epilogue({ subsets: ["latin", "latin-ext"], variable: "--font-store8-heading", display: "swap" });
const body = Figtree({ subsets: ["latin", "latin-ext"], variable: "--font-store8-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Ranek view. */
export const fontVars = `${head.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--font-store8-heading)", body: "var(--font-store8-body)" };
