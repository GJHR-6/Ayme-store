# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server (localhost:3000)
npm run build    # production build
npm run lint     # ESLint
```

No test suite exists yet.

## Architecture

Static e-commerce store. No backend currently — all data is local JSON. Orders flow through WhatsApp, not a payment gateway.

**Product data** lives in `src/data/products.json` (typed via `src/types/product.ts`). Adding/editing products means editing that JSON file directly. The catalog page groups products by `category` field; add new category labels to the `categoryLabels` map in `src/app/catalogo/page.tsx`.

**Store config** (`src/config/store.ts`) is the single source of truth for name, tagline, WhatsApp number, currency symbol, and social links. Change it there; the rest of the site reads from it.

**Cart state** uses Zustand with `persist` middleware, stored in `localStorage` under key `ayme-store-cart`. Any component using `useCartStore` must be a Client Component (`"use client"`). Cart pages also need a `mounted` guard to avoid hydration mismatches:
```tsx
const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);
if (!mounted) return null;
```

**Checkout flow** builds a WhatsApp URL with the cart contents encoded as a message and opens `wa.me/{whatsapp}`. No payment processing.

**Theme** uses Tailwind v4's `@theme` block in `globals.css` — custom `gold-*` color tokens (50–900) are defined there. Use `gold-*` classes for the brand palette and `stone-*` for neutrals. Fonts: `var(--font-playfair)` for headings (apply via inline style), `var(--font-inter)` is set as body default.

**Pages:**
- `/` — hero + 3 featured products + about + WhatsApp CTA (Server Component)
- `/catalogo` — all products grouped by category (Server Component)
- `/carrito` — cart management + WhatsApp order send (Client Component)
- `/contacto` — contact info page
