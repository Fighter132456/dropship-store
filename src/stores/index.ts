import { DefaultHome } from "@/stores/default/Home";
import { DefaultProduct } from "@/stores/default/Product";
import { Store1Home } from "@/stores/store1/Home";
import { Store1Product } from "@/stores/store1/Product";
import { Store2Home } from "@/stores/store2/Home";
import { Store2Product } from "@/stores/store2/Product";
import { Store3Home } from "@/stores/store3/Home";
import { Store3Product } from "@/stores/store3/Product";
import { Store4Home } from "@/stores/store4/Home";
import { Store4Product } from "@/stores/store4/Product";
import { Store5Home } from "@/stores/store5/Home";
import { Store5Product } from "@/stores/store5/Product";
import { Store6Home } from "@/stores/store6/Home";
import { Store6Product } from "@/stores/store6/Product";
import { Store7Home } from "@/stores/store7/Home";
import { Store7Product } from "@/stores/store7/Product";
import { Store8Home } from "@/stores/store8/Home";
import { Store8Product } from "@/stores/store8/Product";
import { Store9Home } from "@/stores/store9/Home";
import { Store9Product } from "@/stores/store9/Product";
import { Store10Home } from "@/stores/store10/Home";
import { Store10Product } from "@/stores/store10/Product";
import { Store11Home } from "@/stores/store11/Home";
import { Store11Product } from "@/stores/store11/Product";
import { Store13Home } from "@/stores/store13/Home";
import { Store13Product } from "@/stores/store13/Product";
import { Store14Home } from "@/stores/store14/Home";
import { Store14Product } from "@/stores/store14/Product";
import type { StoreViews } from "@/stores/types";

/** Pages a store draws itself, by tenant slug. Colours and copy live in src/stores/<slug>/theme.ts, registered in src/themes/index.ts. */
const VIEWS: Record<string, Partial<StoreViews>> = {
  store1: { Home: Store1Home, Product: Store1Product },
  store2: { Home: Store2Home, Product: Store2Product },
  store3: { Home: Store3Home, Product: Store3Product },
  store4: { Home: Store4Home, Product: Store4Product },
  store5: { Home: Store5Home, Product: Store5Product },
  store6: { Home: Store6Home, Product: Store6Product },
  store7: { Home: Store7Home, Product: Store7Product },
  store8: { Home: Store8Home, Product: Store8Product },
  store9: { Home: Store9Home, Product: Store9Product },
  store10: { Home: Store10Home, Product: Store10Product },
  store11: { Home: Store11Home, Product: Store11Product },
  store13: { Home: Store13Home, Product: Store13Product },
  store14: { Home: Store14Home, Product: Store14Product },
};

export function storeViews(slug: string): StoreViews {
  return { Home: DefaultHome, Product: DefaultProduct, ...VIEWS[slug] };
}
