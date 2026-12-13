import { Anton, Work_Sans } from "next/font/google";

// Anton is static (one weight); Work Sans is variable (no weight, no axes)
const head = Anton({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-store10-heading", display: "swap" });
const body = Work_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-store10-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Tork view. */
export const fontVars = `${head.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--font-store10-heading)", body: "var(--font-store10-body)" };
