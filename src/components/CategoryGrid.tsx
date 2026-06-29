"use client";

import { useRouter } from "next/navigation";
import {
  Sparkles, Shirt, Flower2, Home, PawPrint,
  Cpu, Camera, Monitor, Zap, Headphones, Gamepad2, Layers, Sun, ImageIcon,
} from "lucide-react";
import Image from "next/image";
import type { Category } from "@/lib/types";
import { CATEGORY_CONFIGS } from "@/lib/categories";

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles size={22} />,
  Shirt: <Shirt size={22} />,
  Flower2: <Flower2 size={22} />,
  Home: <Home size={22} />,
  PawPrint: <PawPrint size={22} />,
  Cpu: <Cpu size={22} />,
  Camera: <Camera size={22} />,
  Monitor: <Monitor size={22} />,
  Zap: <Zap size={22} />,
  Headphones: <Headphones size={22} />,
  Gamepad2: <Gamepad2 size={22} />,
  Layers: <Layers size={22} />,
  Sun: <Sun size={22} />,
  Image: <ImageIcon size={22} />,
};

interface CategoryGridProps {
  categories: Category[];
  activeCategory?: string | null;
}

export function CategoryGrid({ categories, activeCategory }: CategoryGridProps) {
  const router = useRouter();

  function handleClick(slug: string) {
    router.push(`/?category=${slug}`);
  }

  return (
    <section id="shop" className="scroll-mt-16 py-4.5">
      <div className="mx-auto max-w-280 px-4.5">
        <div className="flex items-end justify-between gap-2.5 mb-2.5">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-text-primary m-0">
              Browse by Category
            </h2>
            <p className="text-muted m-0 text-sm mt-0.5">
              Select a category to explore products
            </p>
          </div>
        </div>

        <div className="grid gap-3.5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => {
            const config = CATEGORY_CONFIGS.find((c) => c.slug === cat.id);
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleClick(cat.id)}
                className="cat-card flex flex-col items-center justify-center text-center gap-2.5 min-h-30 p-3.5 cursor-pointer transition-all"
                style={isActive ? {
                  borderColor: config?.accent,
                  background: `color-mix(in srgb, ${config?.accent} 10%, transparent)`,
                  boxShadow: `0 0 0 2px color-mix(in srgb, ${config?.accent} 30%, transparent)`,
                } : {}}
              >
                <div className="relative z-1 transition-colors">
                  {config?.iconImage ? (
                    <Image
                      src={config.iconImage}
                      alt={cat.title}
                      width={56}
                      height={56}
                      className="rounded-xl object-cover"
                    />
                  ) : (
                    <span style={{ color: isActive ? config?.accent : undefined }}>
                      {iconMap[cat.icon] ?? <ImageIcon size={22} />}
                    </span>
                  )}
                </div>
                <div className="relative z-1">
                  <b className="text-sm text-text-primary block">{cat.title}</b>
                  <small className="text-muted text-xs">{cat.subtitle}</small>
                </div>
                {cat.badge && (
                  <span className="badge-pill absolute top-2.5 right-2.5">{cat.badge}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
