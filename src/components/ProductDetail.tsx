"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowLeft, Check, ShoppingCart, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import type { ScenePackUIItem } from "@/lib/types";
import { trackViewItem, trackAddToCart, trackSelectItem } from "@/lib/analytics";
import { useCart } from "./providers/CartProvider";
import { ImageWithFallback } from "./ui/ImageWithFallback";

interface ProductDetailProps {
  pack: ScenePackUIItem;
  related?: ScenePackUIItem[];
}


export function ProductDetail({ pack, related }: ProductDetailProps) {
  const { addToCart } = useCart();
  const [activeIdx, setActiveIdx] = useState(0);
  const viewedRef = useRef(false);

  useEffect(() => {
    if (!viewedRef.current) {
      viewedRef.current = true;
      trackViewItem({ id: pack.id, name: pack.title, price: pack.price, category: pack.tags[0] });
    }
  }, [pack.id, pack.title, pack.price, pack.tags]);

  const images = pack.images.length > 0 ? pack.images : [pack.imageUrl];
  const thumbnails = pack.thumbnails.length > 0 ? pack.thumbnails : images;
  const mainImage = images[activeIdx] ?? pack.imageUrl;

  function handleAddToCart() {
    addToCart({
      cartItemId: pack.id,
      productId: pack.id,
      title: pack.title,
      price: pack.price,
      imageUrl: pack.imageUrl,
    });
    trackAddToCart({ id: pack.id, name: pack.title, price: pack.price, category: pack.tags[0] });
  }

  return (
    <main>
      <section className="pt-8 pb-4.5">
        <div className="mx-auto max-w-280 px-4.5">
          <Link
            href="/#shop"
            className="inline-flex items-center gap-1.5 text-muted text-sm hover:text-text-primary transition-colors mb-4"
          >
            <ArrowLeft size={14} />
            Back to products
          </Link>

          <div className="grid gap-6 lg:grid-cols-2 items-start">
            {/* Image gallery */}
            <div className="flex flex-col gap-3">
              {/* Main preview */}
              <div className="card overflow-hidden">
                <div className="relative aspect-square">
                  <ImageWithFallback
                    key={mainImage}
                    src={mainImage}
                    alt={`${pack.title} — image ${activeIdx + 1}`}
                    fill
                    className="object-cover"
                    fallbackClassName="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent2/10"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                  {pack.tags[0] && (
                    <div className="absolute left-3 top-3 z-2 corner-badge">{pack.tags[0]}</div>
                  )}
                  <div className="absolute right-3 top-3 z-2 corner-badge flex items-center gap-1 text-xs text-muted">
                    <ImageIcon size={12} />
                    {images.length} images
                  </div>
                </div>
              </div>

              {/* Horizontal scrolling thumbnail strip */}
              {thumbnails.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {thumbnails.slice(0, 8).map((url, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIdx(i)}
                      aria-label={`View image ${i + 1}`}
                      className={`relative shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        i === activeIdx
                          ? "border-accent ring-2 ring-accent/20"
                          : "border-line hover:border-accent/40"
                      }`}
                    >
                      <ImageWithFallback
                        src={url}
                        alt={`${pack.title} ${i + 1}`}
                        fill
                        className="object-cover"
                        fallbackClassName="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent2/10"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info panel */}
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex gap-2 flex-wrap mb-2">
                  {pack.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <h1 className="text-2xl font-extrabold text-text-primary tracking-tight">
                  {pack.title}
                </h1>
                <p className="text-muted mt-1">{pack.subtitle}</p>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-text-primary">${pack.price}</span>
              </div>

              <p className="text-muted text-sm leading-relaxed">{pack.description}</p>

              {/* Product features */}
              {pack.bulletPoints.length > 0 && (
                <ul className="space-y-1.5">
                  {pack.bulletPoints.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted">
                      <Check size={14} className="text-accent shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              <button
                onClick={handleAddToCart}
                className="btn btn-primary py-3.5! text-base w-full mt-2 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={18} />
                Add to Cart — ${pack.price}
              </button>
            </div>
          </div>

          {/* Related packs */}
          {related && related.length > 0 && (
            <div className="mt-10">
              <h2 className="text-lg font-bold tracking-tight text-text-primary mb-3">
                You might also like
              </h2>
              <div className="grid gap-3.5 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    className="card overflow-hidden group relative aspect-square"
                    onClick={() => trackSelectItem({ id: p.id, name: p.title, price: p.price, list: "related_packs" })}
                  >
                    <ImageWithFallback
                      src={p.imageUrl}
                      alt={p.title}
                      fill
                      className="object-cover"
                      fallbackClassName="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent2/10"
                      sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3.5 py-4 flex flex-col gap-1">
                      <b className="text-sm text-white leading-snug">{p.title}</b>
                      <div className="font-extrabold text-white">${p.price}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
