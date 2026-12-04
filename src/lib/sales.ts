/** Real money only for a store the owner launched in the panel (theme_json.launched): one Stripe key serves every store,
 *  so a trial store must refuse live payments by itself. Test keys sell nothing real and stay open. */
export const salesClosed = (secretKey: string | undefined, theme: { launched?: unknown } | undefined): boolean =>
  /^(sk|rk)_live_/.test(secretKey ?? "") && theme?.launched !== true;
