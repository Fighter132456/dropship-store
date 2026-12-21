import type { Metadata } from "next";
import { headers } from "next/headers";
import { Alegreya_Sans, Bricolage_Grotesque, Fraunces, Geist, Geist_Mono, Nunito_Sans, Sora } from "next/font/google";
import { AnalyticsLoader } from "@/components/AnalyticsLoader";
import { CookieConsent } from "@/components/CookieConsent";
import { JsonLd } from "@/components/JsonLd";
import { SentryLoader } from "@/components/SentryLoader";
import { comingSoon } from "@/lib/coming-soon";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { isPolishLegal } from "@/lib/legal-content";
import { tenantOgImageUrl } from "@/lib/seo-meta";
import { buildOrganizationSchema, buildWebSiteSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import { getTenant } from "@/lib/tenant";
import { storeChrome } from "@/stores/chrome";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  preload: false, // per store: fetched only where its theme uses it
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin", "latin-ext"],
  preload: false, // per store: fetched only where its theme uses it
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  preload: false, // per store: fetched only where its theme uses it
  display: "swap",
});

const alegreya = Alegreya_Sans({
  variable: "--font-alegreya",
  subsets: ["latin", "latin-ext"],
  preload: false, // per store: fetched only where its theme uses it
  weight: ["500", "700", "900"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin", "latin-ext"],
  preload: false, // per store: fetched only where its theme uses it
  display: "swap",
});

/** Theme typography names (Google Fonts families) to the CSS variable next/font exposes. */
const FONT_VARS: Record<string, string> = {
  "Bricolage Grotesque": "var(--font-bricolage)",
  "Alegreya Sans": "var(--font-alegreya)",
  Sora: "var(--font-sora)",
  Fraunces: "var(--font-fraunces)",
  "Nunito Sans": "var(--font-nunito-sans)",
};

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenant();
  const title = tenant?.name ?? "Dropship Store";
  const description =
    tenant?.theme_json.copy?.tagline ?? "Multi-tenant dropship storefront";
  const domain = tenant?.domain;
  const siteOrigin = tenant && domain ? `https://${domain}` : null;
  const ogImage =
    tenant && siteOrigin ? tenantOgImageUrl(tenant, siteOrigin) : undefined;

  return {
    title: { default: title, template: `%s · ${title}` },
    description,
    ...(comingSoon((await headers()).get("host"), domain, tenant?.theme_json) ? { robots: { index: false, follow: false } } : {}),
    ...(tenant?.theme_json.favicon ? { icons: { icon: { url: tenant.theme_json.favicon, type: "image/svg+xml" } } } : {}),
    ...(domain && siteOrigin
      ? {
          metadataBase: new URL(siteOrigin),
          openGraph: {
            title,
            description,
            siteName: title,
            locale: tenant?.theme_json.copy?.locale === "pl" ? "pl_PL" : "en_US",
            type: "website",
            ...(ogImage ? { images: [{ url: ogImage, alt: `${title} logo` }] } : {}),
          },
          twitter: {
            card: ogImage ? "summary_large_image" : "summary",
            title,
            description,
            ...(ogImage ? { images: [ogImage] } : {}),
          },
        }
      : {}),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const tenant = await getTenant();
  const soon = !!tenant && comingSoon((await headers()).get("host"), tenant.domain, tenant.theme_json);
  const bg = tenant?.theme_json.colors?.background ?? "#f8fafc";
  const text = tenant?.theme_json.colors?.text ?? "#0f172a";
  const primary = tenant?.theme_json.colors?.primary ?? "#2563eb";
  const colors = tenant?.theme_json.colors;
  const typography = tenant?.theme_json.typography;
  const radius = tenant?.theme_json.radius;
  // a store's own fonts win; the table below serves the theme names of the older stores
  const chrome = tenant ? storeChrome(tenant.slug) : undefined;
  const storeFonts = chrome?.fonts;
  const Consent = chrome?.Consent ?? CookieConsent;
  const bodyFont = storeFonts?.body ?? (typography?.body ? FONT_VARS[typography.body] : undefined);
  const headingFont = storeFonts?.heading ?? (typography?.heading ? FONT_VARS[typography.heading] : undefined);
  const themeVars = {
    ...(colors?.surface ? { "--surface": colors.surface } : {}),
    ...(colors?.muted ? { "--muted": colors.muted } : {}),
    ...(colors?.accent ? { "--accent": colors.accent } : {}),
    ...(colors?.surface ? { "--card-border": "transparent" } : {}),
    ...(typeof radius === "number" ? { "--radius": `${radius}px` } : {}),
    ...(headingFont ? { "--font-heading": headingFont } : {}),
  } as React.CSSProperties;
  const umamiId =
    tenant?.theme_json.umami_website_id ??
    (tenant?.slug === "store1"
      ? process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
      : tenant?.slug === "store2"
        ? (process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID_STORE2 ??
          "aff7de94-597b-41df-afc8-3d81fab4f609")
        : undefined);
  const umamiBase =
    process.env.NEXT_PUBLIC_UMAMI_BASE_URL ?? "https://analytics.fighter132456.pl";

  const siteOrigin = tenant ? await getSiteOrigin(tenant) : null;
  const globalSchema =
    tenant && siteOrigin
      ? [
          buildOrganizationSchema(tenant, siteOrigin, getTenantSupportEmail(tenant)),
          buildWebSiteSchema(tenant, siteOrigin),
        ]
      : null;

  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${nunitoSans.variable} ${sora.variable} ${bricolage.variable} ${alegreya.variable} h-full antialiased`}
    >
      <body
        className={`min-h-full flex flex-col ${storeFonts?.className ?? ""}`}
        style={{
          backgroundColor: bg,
          color: text,
          ...(bodyFont ? { fontFamily: bodyFont } : {}),
          ...themeVars,
        }}
      >
        {globalSchema ? <JsonLd data={globalSchema} /> : null}
        <AnalyticsLoader websiteId={umamiId} baseUrl={umamiBase} />
        <SentryLoader
          dsn={process.env.NEXT_PUBLIC_SENTRY_DSN}
          environment={process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development"}
        />
        <Consent
          primaryColor={primary}
          polish={tenant ? isPolishLegal(tenant) : false}
        />
        {tenant && soon ? (
          <main className="flex flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
            <h1 className="text-3xl font-bold">{tenant.name}</h1>
            <p className="text-lg">{isPolishLegal(tenant) ? "Wkrótce otwarcie" : "Coming soon"}</p>
          </main>
        ) : (
          children
        )}
      </body>
    </html>
  );
}
