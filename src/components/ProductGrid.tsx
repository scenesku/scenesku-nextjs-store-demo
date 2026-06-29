"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Script from "next/script";
import type { ScenePackUIItem } from "@/lib/types";
import { trackSelectItem, trackAddToCart, trackViewItemList } from "@/lib/analytics";
import { useCart } from "./providers/CartProvider";
import { ImageWithFallback } from "./ui/ImageWithFallback";

interface ProductGridProps {
  packs: ScenePackUIItem[];
  activeCategoryLabel?: string | null;
}

const CATEGORY_DESCRIPTIONS: Record<string, { text: string; linkText: string }> = {
  "Women's Fashion": {
    text: "curated high-end products with optimized meta tags, powered by",
    linkText: "SceneSKU's Ready-made E-commerce Scene Packs",
  },
  "Men's Fashion": {
    text: "lifestyle and apparel products with structured product data, powered by",
    linkText: "SceneSKU's Ready-made E-commerce Scene Packs",
  },
  "Beauty & Skincare": {
    text: "luxury beauty products with rich schema markup, powered by",
    linkText: "SceneSKU's Ready-made E-commerce Scene Packs",
  },
  "Home & Living": {
    text: "home décor and essentials with professional imagery, powered by",
    linkText: "SceneSKU's Ready-made E-commerce Scene Packs",
  },
  "Pet Supplies": {
    text: "pet product demos with realistic mock data, powered by",
    linkText: "SceneSKU's Ready-made E-commerce Scene Packs",
  },
};

export function ProductGrid({ packs, activeCategoryLabel }: ProductGridProps) {
  const { addToCart } = useCart();
  const hasFiredRef = useRef(false);

  const visible = packs;
  const label = activeCategoryLabel ?? "Electronics Products";
  const categoryDesc = CATEGORY_DESCRIPTIONS[label] ?? null;

  useEffect(() => {
    if (visible.length > 0 && !hasFiredRef.current) {
      hasFiredRef.current = true;
      trackViewItemList(
        visible.map((p) => ({ id: p.id, name: p.title, price: p.price })),
        activeCategoryLabel ?? "all_packs",
      );
    }
  }, [visible, activeCategoryLabel]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${label} — SceneSKU Demo Store`,
    description: `E-commerce mock/test data powered by SceneSKU. ${visible.length} products in ${label}.`,
    numberOfItems: visible.length,
    itemListElement: visible.map((pack, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: pack.title,
        description: pack.subtitle,
        image: pack.imageUrl,
        brand: {
          "@type": "Brand",
          name: "SceneSKU",
        },
        offers: {
          "@type": "Offer",
          price: pack.price,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          description: "E-commerce mock/test data powered by SceneSKU",
        },
      },
    })),
  };

  return (
    <section id="packs" className="scroll-mt-16 py-4.5">
      <Script
        id="product-list-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-280 px-4.5">
        <div className="flex items-end justify-between gap-2.5 mb-2.5">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-text-primary m-0">
              {label}
            </h2>
            {categoryDesc ? (
              <p className="text-muted m-0 text-sm mt-0.5">
                This category features {visible.length} {categoryDesc.text}{" "}
                <a
                  href="https://scenesku.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline font-medium"
                >
                  {categoryDesc.linkText}
                </a>
                . Build client demos with realistic images instantly.
              </p>
            ) : (
              <p className="text-muted m-0 text-sm mt-0.5">
                Free shipping over $50 · 30-day returns · 1-year warranty
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-3.5 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((pack) => (
            <article key={pack.id} className="card relative overflow-hidden h-80">
              <Link
                href={`/products/${pack.id}`}
                className="block h-full"
                onClick={() => trackSelectItem({ id: pack.id, name: pack.title, price: pack.price, list: "pack_grid" })}
              >
                <ImageWithFallback
                  src={pack.imageUrl ? `${pack.imageUrl}${pack.imageUrl.includes('?') ? '&' : '?'}w=600` : pack.imageUrl}
                  alt={`SceneSKU high-quality e-commerce mock image - ${pack.title}`}
                  fill
                  className="object-cover"
                  fallbackClassName="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent2/10"
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                />
                {pack.tags[0] && (
                  <div className="absolute left-3 top-3 z-2 corner-badge">
                    {pack.tags[0]}
                  </div>
                )}
              </Link>

              <div className="absolute inset-x-0 bottom-0 z-2 bg-linear-to-t from-black/80 via-black/50 to-transparent px-3.5 pb-3.5 pt-14">
                <Link
                  href={`/products/${pack.id}`}
                  className="text-sm font-bold text-white drop-shadow-md hover:text-white/90 transition-colors line-clamp-1"
                >
                  {pack.title}
                </Link>
                <div className="flex items-center justify-between gap-2.5 mt-1.5">
                  <div className="font-extrabold text-white text-base drop-shadow-md">${pack.price}</div>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart({ cartItemId: pack.id, productId: pack.id, title: pack.title, price: pack.price, imageUrl: pack.imageUrl });
                      trackAddToCart({ id: pack.id, name: pack.title, price: pack.price });
                    }}
                    aria-label={`Add ${pack.title} to cart`}
                    className="bg-white/90 text-black font-semibold text-sm py-1.5 px-3 rounded-full hover:bg-white transition-colors cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
