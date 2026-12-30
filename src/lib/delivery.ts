/** Where a parcel can be sent: the payment page accepts these and the cart names them. */
export const SHIPPING_COUNTRIES = ["PL", "DE", "CZ", "SK", "AT", "NL", "BE", "FR", "IT", "ES"] as const;

export function shippingCountryNames(polish: boolean): string {
  const names = new Intl.DisplayNames([polish ? "pl" : "en"], { type: "region" });
  return SHIPPING_COUNTRIES.map((code) => names.of(code)).join(", ");
}
