import { Big_Shoulders, Work_Sans } from "next/font/google";

const head = Big_Shoulders({ subsets: ["latin", "latin-ext"], weight: ["700", "800", "900"], variable: "--tork-heading", display: "swap" });
const body = Work_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--tork-body", display: "swap" });

/** Class names that define the font variables; put on the root element of every Tork view. */
export const fontVars = `${head.variable} ${body.variable}`;

/** For src/stores/chrome.ts: cart, payment and legal pages use the same fonts. */
export const fonts = { className: fontVars, heading: "var(--tork-heading)", body: "var(--tork-body)" };
