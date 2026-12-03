# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Shoppers in Poland on a phone or a desktop, arriving without knowing the shop. Two stores share one codebase, each with its own look:

- **PawNest** (`store2`): every dog owner, no age group narrowed down. Humour must read for everyone, without slang.
- **Store 1** (`store1`, name to be replaced): owners of dogs and cats, looking for play, grooming and feeding accessories.

## Product Purpose

Small pet-accessory shops with a few products each. A visitor should understand what the shop sells, trust it enough to open a product, and buy it through Stripe Checkout. In this phase the owner is testing look and function on the current products; the real product range comes later. Success: neither shop looks like a template, cheap, tacky, or like the other one.

## Operating Context

One Next.js app on one Vercel project serves both tenants; products, theme data and orders live in Supabase. Suppliers ship from China through CJ Dropshipping. Payments run in Stripe test mode. The owner edits prices and visibility in a separate panel; agents on a VPS later write per-store code in `src/stores/<slug>/`.

## Capabilities and Constraints

- Each store owns `src/stores/<slug>/` (theme, header, footer, home and product views) and `public/stores/<slug>/`. Cart, checkout, cookie consent, legal pages and data access are shared and only take the store's header, footer and tokens.
- Interface language is Polish (legal pages included), currency PLN.
- Catalogue today: PawNest has a dog bed (M, light grey), a raised washable Oxford dog bed, black harness size L, a green silicone lick mat. Store 1 has a velvet pet tunnel, an S-shaped folding cat tunnel, a de-shedding glove, an electrostatic hair brush, a four-layer slow-feeder puzzle bowl.
- Product photos come from CJ and vary in background and quality. The Store 1 glove keeps its old collage photo (owner decision).
- Shipping texts stay as they are. Prices, delivery time and return window come from tenant data and are never typed into views.
- Content is visible without JavaScript and motion respects `prefers-reduced-motion`.

## Brand Commitments

- Each store has its own logo (mark and designed name) and favicon.
- PawNest keeps its name and must entertain.
- Store 1 gets a new name that reads well in Polish and abroad. The owner checks trademarks (UPRP, EUIPO); never state that a name is free.
- Layout and colour are open; reference brands are indifferent.

## Evidence on Hand

CJ product photos and the product descriptions in the database. No reviews, ratings, customer counts, awards, guarantees beyond the legal return right, or verified material certificates exist; none may be shown or implied. Stock footage or photos (free commercial licence) may only set a mood, never stand in for a product. Paid AI imagery needs a quote and consent first and must not alter the product.

## Product Principles

- The product is shown as it is: no invented claims, no social proof without data.
- Each store is recognisably itself; changing one never changes the other.
- Buying stays plain and fast whatever the personality around it.
- Failure means repetitive, tacky, or cheap.

## Accessibility & Inclusion

Readable contrast, keyboard operable, touch targets of at least 44 px, reduced motion honoured.
