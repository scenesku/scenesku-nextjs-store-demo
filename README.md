# SceneSKU Next.js Multi-Category Store Demo

A demo ecommerce storefront built with **Next.js 16** that uses [SceneSKU API](https://scenesku.com) product data and lifestyle imagery to simulate a real multi-category online store.

**Live demo:** [https://nextjs-demo.scenesku.com](https://nextjs-demo.scenesku.com)

---

## Overview

This store demonstrates how to build a product store powered by the SceneSKU API. Each category uses SceneSKU scene pack data — product titles, descriptions, pricing, and lifestyle images — to populate a fully functional storefront UI.

**Categories included:**
- Women's Fashion
- Men's Fashion
- Beauty & Skincare
- Home & Living
- Pet Supplies

**What this demo includes:**
- Per-category hero banners with matching color themes
- Live product listing fetched server-side from the SceneSKU API
- Product detail page with horizontal image strip
- Cart with checkout flow (email capture — no real payments)
- Dark/light/auto theme toggle
- Fully responsive, mobile-first design

**This is a demo store.** No real payments are processed.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Fonts | Geist Sans / Geist Mono |
| Icons | Lucide React |
| State | React Context API + localStorage |
| Deployment | Vercel (recommended) |

---

## Prerequisites

- Node.js 20+
- A SceneSKU API key — get one at [scenesku.com](https://scenesku.com) under **Settings → API Keys**

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/your-org/scenesku-nextjs-store-demo
cd scenesku-nextjs-store-demo
npm install
# or
yarn install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in your values:

```env
# Required — SceneSKU API key
SCENESKU_API_KEY=scenesku_your_key_here
```

> **Security note:** `SCENESKU_API_KEY` is server-side only. Never prefix it with `NEXT_PUBLIC_` — the key is never sent to the browser.

### 3. Run the development server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Architecture

### Data flow

```
SceneSKU API (server-side only)
  └── src/lib/scenesku-api.ts      ← typed fetch client + adaptScenePack()
  └── src/lib/data-loader.ts       ← getPacksForCategory(), getScenePackDetail()
       └── Next.js Server Components (page.tsx)
            └── Client components receive serialized props
```

All API calls happen server-side. The `SCENESKU_API_KEY` is never exposed to the client.

### Category-driven routing

The active category is stored in the URL as `?category=<slug>`. When a user clicks a category:

1. `router.push('/?category=womens-fashion')` updates the URL
2. The server component re-renders and calls `getPacksForCategory(slug)`
3. The page renders with the category's products, banner, and color theme

### Per-category theming

Each category defines its own `accent`, `accent2`, `banner`, and `heroOverlay` in `src/lib/categories.ts`. The active category's colors are applied as inline CSS vars on `<main>`:

```tsx
<main style={{ "--accent": config.accent, "--accent2": config.accent2 }}>
```

All Tailwind utility classes using `bg-accent`, `text-accent`, `border-accent`, etc. automatically pick up the category color.

### Caching (ISR)

Fetch calls use Next.js ISR via `next: { revalidate: 3600, tags: ["scenesku"] }`:

- Product listings are cached for 1 hour per category
- Individual product detail pages revalidate after 1 hour
- On-demand revalidation via `revalidateTag("scenesku")` in an API route

### Key files

```
src/
├── lib/
│   ├── categories.ts        # Category configs — slug, label, banner, accent colors
│   ├── scenesku-api.ts      # API client — fetch wrappers + adaptScenePack()
│   ├── data-loader.ts       # getPacksForCategory(), getScenePackDetail()
│   └── types.ts             # ScenePack, ScenePackUIItem, Category, CartItem
├── components/
│   ├── Hero.tsx             # Hero banner — swaps image + overlay per category
│   ├── ShopSection.tsx      # Category grid + product grid container
│   ├── CategoryGrid.tsx     # Category chips with per-category accent colors
│   ├── ProductGrid.tsx      # Product card grid
│   ├── ProductDetail.tsx    # Product detail: image strip + add to cart
│   ├── CtaBanner.tsx        # CTA banner
│   ├── SupportGrid.tsx      # Trust signal cards
│   ├── CartDrawer.tsx       # Slide-in cart
│   ├── CheckoutDialog.tsx   # Email capture modal
│   └── providers/
│       ├── CartProvider.tsx      # Cart state (localStorage key: "scenesku-cart")
│       ├── ThemeProvider.tsx     # Dark/light/auto theme
│       └── ToastProvider.tsx
└── app/
    ├── layout.tsx           # Root layout (fonts, theme script, providers)
    ├── page.tsx             # Home — reads ?category param, fetches products
    ├── products/[id]/       # Product detail page (ISR)
    ├── about/               # About page
    ├── privacy/             # Privacy policy
    ├── terms/               # Terms of service
    └── sitemap.ts           # Dynamic sitemap from API
```

---

## SceneSKU API Integration

### Authentication

All requests use Bearer token authentication:

```
Authorization: Bearer <SCENESKU_API_KEY>
```

### Endpoints used

| Endpoint | Purpose |
|----------|---------|
| `GET /api/v1/categories/{slug}/scene-packs` | Fetch products for a category (paginated) |
| `GET /api/v1/scene-packs/{id}` | Fetch single product for detail page |
| `GET /api/v1/scene-packs` | Fetch all products (used by sitemap) |

### Response adapter

The API's `ScenePack` shape is adapted to `ScenePackUIItem` via `adaptScenePack()` in `src/lib/scenesku-api.ts`:

```ts
function adaptScenePack(pack: ScenePack): ScenePackUIItem {
  const pd = pack.product_data;
  const firstImage = pack.images?.[0];
  return {
    id: pack.id,
    title: pd?.product_title ?? "Product",
    subtitle: pd?.categories?.[0] ?? "",
    description: pd?.long_description ?? pd?.short_description ?? "",
    price: pd?.price ? parseFloat(pd.price) : 0,
    tags: pd?.tags ?? [],
    imageUrl: firstImage?.thumbnail_url ?? firstImage?.image_url ?? "",
    images: pack.images?.map((img) => img.image_url) ?? [],
    categoryIds: pack.categories?.map((c) => c.slug) ?? [],
  };
}
```

If the SceneSKU API changes a field name, only this function needs updating — all components remain unchanged.

---

## Adding or Changing Categories

Edit `src/lib/categories.ts` to add, remove, or restyle a category:

```ts
{
  slug: "your-category-slug",   // must match SceneSKU API category slug
  label: "Your Category",
  subtitle: "Short description",
  icon: "LucideIconName",       // any Lucide icon — add to iconMap in CategoryGrid.tsx
  banner: "https://...",        // hero banner image URL
  accent: "#hexcolor",          // primary accent color
  accent2: "#hexcolor",         // secondary accent color
  heroOverlay: "from-[#hex]/55 via-[#hex]/20 to-transparent",  // Tailwind gradient
}
```

---

## Design System

Styling uses **Tailwind CSS v4** with no `tailwind.config.js`. Design tokens are CSS custom properties in `src/app/globals.css`:

```css
:root {
  --accent: #007aff;
  --accent2: #6d28d9;
  --radius: 20px;
}
.dark { --accent: #66d3ff; }
```

Dark mode is toggled by adding/removing `.dark` on `<html>`. An inline script in `layout.tsx` applies the class before hydration to prevent FOUC.

### Key CSS classes

| Class | Purpose |
|-------|---------|
| `.card` | Glassmorphism panel with backdrop blur and glow |
| `.hero-card` | Transparent card variant for hero banners |
| `.cat-card` | Category filter chip |
| `.btn` | Base button style |
| `.btn-primary` | Gradient primary CTA button |
| `.pill` | Small status badge |
| `.corner-badge` | Image overlay badge |

---

## Deployment (Vercel)

1. Push to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add environment variables in **Project Settings → Environment Variables**:
   - `SCENESKU_API_KEY` (required)
4. Deploy

---

## Extending

### Add pagination

`getPacksForCategory(slug, page, perPage)` supports pagination. To add a "Load more" button, use a server action or Route Handler that increments the page and merges results.

### Add on-demand revalidation

Create `src/app/api/revalidate/route.ts`:

```ts
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-revalidate-secret");
  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  revalidateTag("scenesku");
  return NextResponse.json({ revalidated: true });
}
```

Call this endpoint from SceneSKU webhooks whenever products are updated.

---

## Scripts

```bash
npm run dev       # Start development server
yarn dev

npm run build     # Production build
yarn build

npm run start     # Start production server
yarn start

npm run lint      # ESLint
yarn lint

npx tsc --noEmit  # Type check
```
