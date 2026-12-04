/** Real money only for a store the owner launched in the panel (theme_json.launched): one Stripe key serves every store,
 *  so a trial store must refuse live payments by itself. Test keys sell nothing real and stay open; a key that is not
 *  recognisably a test key (stray quote or space included) counts as real money. */
export const salesClosed = (secretKey: string | undefined, theme: { launched?: unknown } | undefined): boolean =>
  !!secretKey && !/^(sk|rk)_test_/.test(secretKey) && theme?.launched !== true;
