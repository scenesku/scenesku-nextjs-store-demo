import { getHardcodedCategories, getPacksForCategory } from "@/lib/data-loader";
import { getCategoryConfig, CATEGORY_CONFIGS } from "@/lib/categories";
import { Hero } from "@/components/Hero";
import { ShopSection } from "@/components/ShopSection";
import { CtaBanner } from "@/components/CtaBanner";

export const revalidate = 3600;

interface Props {
  searchParams: Promise<{ category?: string }>;
}

const DEFAULT_CATEGORY = CATEGORY_CONFIGS[0].slug;

export default async function Home({ searchParams }: Props) {
  const { category } = await searchParams;
  const activeCategory = category && CATEGORY_CONFIGS.some((c) => c.slug === category)
    ? category
    : DEFAULT_CATEGORY;
  const categories = getHardcodedCategories();
  const packs = await getPacksForCategory(activeCategory);
  const config = getCategoryConfig(activeCategory);

  return (
    <main style={{ "--accent": config.accent, "--accent2": config.accent2 } as React.CSSProperties}>
      <Hero config={config} />
      <ShopSection categories={categories} packs={packs} activeCategory={activeCategory} />
      <CtaBanner />
    </main>
  );
}
