import { CategoryGrid } from "./CategoryGrid";
import { ProductGrid } from "./ProductGrid";
import { DevConsole } from "./DevConsole";
import type { Category, ScenePackUIItem } from "@/lib/types";

interface ShopSectionProps {
  categories: Category[];
  packs: ScenePackUIItem[];
  activeCategory: string | null;
}

export function ShopSection({ categories, packs, activeCategory }: ShopSectionProps) {
  const activeCategoryLabel = activeCategory
    ? categories.find((c) => c.id === activeCategory)?.title ?? "All Products"
    : "All Products";

  return (
    <>
      <CategoryGrid categories={categories} activeCategory={activeCategory} />
      <ProductGrid
        packs={packs}
        activeCategoryLabel={activeCategoryLabel}
      />
      <DevConsole packs={packs} categoryLabel={activeCategoryLabel} />
    </>
  );
}
