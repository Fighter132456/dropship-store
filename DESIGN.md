# Design

One app, one visual world per store. A world lives only in `src/stores/<slug>/` (`theme.ts`, `Header`, `Footer`, `Home`, `Product`, `store.module.css`) and `public/stores/<slug>/`. New stores get their own world; never copy another store's layout or motifs.

## Shared by every store
- Cart, checkout, cookie consent, legal pages, FAQ and data access. They take the store's header, footer and theme tokens.
- Delivery time, return window and prices come from tenant data (`src/lib/product-facts.ts`, `src/themes/facts.ts`).
- Product page content: gallery, title, price, add to cart, delivery, returns, payment, description, SKU, safety data when present.
- No reviews, ratings, counters or claims without data. Product photos are never replaced or altered.
- Content visible without JavaScript; motion respects `prefers-reduced-motion`; touch targets at least 44 px.

## Kudlo (`store1`): "Makatka", a stitched kitchen hanging
- Colour: white linen with a faint dot weave, red `#c1121f`, cobalt `#163a8a`, ink `#13204a`, muted `#47517a`; hoop wood `#d99a4e`.
- Type: Alegreya Sans 500/700/900. The hero motto is drawn as cross stitch (`Stitched.tsx`); letters outside its alphabet fall back to plain text.
- Motifs: cross-stitch borders (`edge-red.svg`, `edge-white.svg`), dashed seams on buttons and frames, embroidery hoop around the first product photo, cobalt binding with red stitch inside around the product gallery.
- Layout: stitched motto beside the hoop (hoop first on a phone), red cloth section with products, four trust boxes. With 4n+1 products the first one takes a 2x2 place; otherwise a centred even row.
- Radius: 4–6 px.

## PawNest (`store2`): "Mapa wybiegu", a park map of a dog run
- Colour: sky `#eef9ff`, ink `#15271a`, meadow green `#79d052`, yellow `#f9df2c` (fill under ink, never text), lilac `#e3b8ff`, blue band, coral pin.
- Type: Bricolage Grotesque.
- Motifs: irregular colour lobes, products as named places (`places.ts`), map pins, pill buttons with a round arrow. It must entertain.
- Layout: headline beside a lobe with a photo, two-column places (one column on a phone, an odd last one spans the row), pill trust strip on blue.
- Radius: 28 px and up, organic shapes.
