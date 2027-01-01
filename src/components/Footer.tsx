import Link from "next/link";
import { ConsentReset } from "@/components/CookieConsent";
import type { Tenant } from "@/types/store";
import { footerLegalLinks, isPolishLegal } from "@/lib/legal-content";

/** The copyright line, shared with stores that draw their own footer. */
export function footerLine(tenant: Tenant): string {
  const polish = isPolishLegal(tenant);
  // A stored footer ending with the English default phrase gets the Polish phrase on a Polish store.
  const customFooter = tenant.theme_json.copy?.footer?.trim();
  const englishDefault = "All rights reserved.";
  return !customFooter
    ? `© ${new Date().getFullYear()} ${tenant.name}. ${polish ? "Wszelkie prawa zastrzeżone." : englishDefault}`
    : polish && customFooter.endsWith(englishDefault)
      ? `${customFooter.slice(0, -englishDefault.length)}Wszelkie prawa zastrzeżone.`
      : customFooter;
}

type FooterProps = {
  tenant: Tenant;
};

export function Footer({ tenant }: FooterProps) {
  const primary = tenant.theme_json.colors?.primary ?? "#2563eb";
  const supportEmail =
    tenant.theme_json.support_email ??
    `support-${tenant.slug}@fighter132456.pl`;

  const footerText = footerLine(tenant);

  return (
    <footer className="mt-auto border-t border-slate-200 bg-[var(--surface,#fff)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-[var(--muted,#475569)] sm:flex-row sm:items-center sm:justify-between">
        <p>{footerText}</p>
        <nav className="flex flex-wrap gap-x-2 gap-y-1">
          <Link href="/#faq" className="inline-flex min-h-11 items-center px-2 hover:underline" style={{ color: primary }}>
            FAQ
          </Link>
          {footerLegalLinks(tenant).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center px-2 hover:underline"
              style={{ color: primary }}
            >
              {link.label}
            </Link>
          ))}
          <ConsentReset polish={isPolishLegal(tenant)} className="inline-flex min-h-11 items-center px-2 hover:underline" style={{ color: primary }} />
          <a
            href={`mailto:${supportEmail}`}
            className="inline-flex min-h-11 items-center px-2 hover:underline"
            style={{ color: primary }}
          >
            {supportEmail}
          </a>
        </nav>
      </div>
    </footer>
  );
}
