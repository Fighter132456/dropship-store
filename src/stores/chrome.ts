import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Store1Footer } from "@/stores/store1/Footer";
import { Store1Header } from "@/stores/store1/Header";
import { Store2Footer } from "@/stores/store2/Footer";
import { Store2Header } from "@/stores/store2/Header";
import { Store3Footer } from "@/stores/store3/Footer";
import { Store3Header } from "@/stores/store3/Header";
import { fonts as Store3Fonts } from "@/stores/store3/fonts";
import { Store4Consent } from "@/stores/store4/Consent";
import { Store4Footer } from "@/stores/store4/Footer";
import { Store4Header } from "@/stores/store4/Header";
import { fonts as Store4Fonts } from "@/stores/store4/fonts";
import { Store5Footer } from "@/stores/store5/Footer";
import { Store5Header } from "@/stores/store5/Header";
import { fonts as Store5Fonts } from "@/stores/store5/fonts";
import { Store6Consent } from "@/stores/store6/Consent";
import { Store6Footer } from "@/stores/store6/Footer";
import { Store6Header } from "@/stores/store6/Header";
import { fonts as Store6Fonts } from "@/stores/store6/fonts";
import { Store7Consent } from "@/stores/store7/Consent";
import { Store7Footer } from "@/stores/store7/Footer";
import { Store7Header } from "@/stores/store7/Header";
import { fonts as Store7Fonts } from "@/stores/store7/fonts";
import { Store8Consent } from "@/stores/store8/Consent";
import { Store8Footer } from "@/stores/store8/Footer";
import { Store8Header } from "@/stores/store8/Header";
import { fonts as Store8Fonts } from "@/stores/store8/fonts";
import { Store9Consent } from "@/stores/store9/Consent";
import { Store9Footer } from "@/stores/store9/Footer";
import { Store9Header } from "@/stores/store9/Header";
import { fonts as Store9Fonts } from "@/stores/store9/fonts";
import { Store10Consent } from "@/stores/store10/Consent";
import { Store10Footer } from "@/stores/store10/Footer";
import { Store10Header } from "@/stores/store10/Header";
import { fonts as Store10Fonts } from "@/stores/store10/fonts";
import { Store11Consent } from "@/stores/store11/Consent";
import { Store11Footer } from "@/stores/store11/Footer";
import { Store11Header } from "@/stores/store11/Header";
import { fonts as Store11Fonts } from "@/stores/store11/fonts";
import { Store13Consent } from "@/stores/store13/Consent";
import { Store13Footer } from "@/stores/store13/Footer";
import { Store13Header } from "@/stores/store13/Header";
import { fonts as Store13Fonts } from "@/stores/store13/fonts";
import { Store14Consent } from "@/stores/store14/Consent";
import { Store14Footer } from "@/stores/store14/Footer";
import { Store14Header } from "@/stores/store14/Header";
import { fonts as Store14Fonts } from "@/stores/store14/fonts";
import type { StoreChrome } from "@/stores/types";

/** Header and footer a store draws itself, by tenant slug. Separate from index.ts: every page view imports the shell. */
const CHROME: Record<string, Partial<StoreChrome>> = {
  store1: { Header: Store1Header, Footer: Store1Footer },
  store2: { Header: Store2Header, Footer: Store2Footer },
  store3: { Header: Store3Header, Footer: Store3Footer, fonts: Store3Fonts },
  store4: { Header: Store4Header, Footer: Store4Footer, Consent: Store4Consent, fonts: Store4Fonts },
  store5: { Header: Store5Header, Footer: Store5Footer, fonts: Store5Fonts },
  store6: { Header: Store6Header, Footer: Store6Footer, Consent: Store6Consent, fonts: Store6Fonts },
  store7: { Header: Store7Header, Footer: Store7Footer, Consent: Store7Consent, fonts: Store7Fonts },
  store8: { Header: Store8Header, Footer: Store8Footer, Consent: Store8Consent, fonts: Store8Fonts },
  store9: { Header: Store9Header, Footer: Store9Footer, Consent: Store9Consent, fonts: Store9Fonts },
  store10: { Header: Store10Header, Footer: Store10Footer, Consent: Store10Consent, fonts: Store10Fonts },
  store11: { Header: Store11Header, Footer: Store11Footer, Consent: Store11Consent, fonts: Store11Fonts },
  store13: { Header: Store13Header, Footer: Store13Footer, Consent: Store13Consent, fonts: Store13Fonts },
  store14: { Header: Store14Header, Footer: Store14Footer, Consent: Store14Consent, fonts: Store14Fonts },
};

export function storeChrome(slug: string): StoreChrome {
  return { Header, Footer, ...CHROME[slug] };
}
