/** The map name of a product, read from its title: a new product of an unknown kind still gets a place. */
const PLACES: [RegExp, string][] = [
  [/trampolin/i, "Taras widokowy"],
  [/legowisk|poduszk|kocyk/i, "Polana drzemek"],
  [/szelk|obroż|smycz/i, "Szlak spacerowy"],
  [/liza|misk/i, "Zatoka lizania"],
  [/zabawk|piłk|gryzak/i, "Plac zabaw"],
];

export const placeOf = (title: string): string => PLACES.find(([pattern]) => pattern.test(title))?.[1] ?? "Nowy zakątek";
