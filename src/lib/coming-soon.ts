// A store still being built shows "Wkrótce" on its own domain until its first publication (the runner sets
// theme_json.coming_soon when it creates the store and clears it when it publishes). Previews answer on another host,
// so the team tests the real pages there. No imports: `node --test` loads it.
export const comingSoon = (host: string | null, domain: string | undefined, theme: { coming_soon?: unknown } | undefined): boolean =>
  theme?.coming_soon === true && !!domain && (host ?? "").split(":")[0].toLowerCase() === domain.toLowerCase();
