export interface CategoryConfig {
  slug: string;
  label: string;
  subtitle: string;
  icon: string;
  iconImage?: string;
  banner: string | null;
  accent: string;
  accent2: string;
  heroOverlay: string;
}

export const CATEGORY_CONFIGS: CategoryConfig[] = [
  {
    slug: "womens-fashion",
    label: "Women's Fashion",
    subtitle: "Apparel & accessories",
    icon: "Sparkles",
    iconImage: "https://cdn.scenesku.com/resources/womens-clothing.webp?w=100",
    banner:
      "https://cdn.scenesku.com/resources/fashion_store_hero_banner_womens_accessories.webp?w=1800",
    accent: "#e91e8c",
    accent2: "#9c27b0",
    heroOverlay: "from-[#3d0030]/55 via-[#6a1050]/20 to-transparent",
  },
  {
    slug: "mens-fashion",
    label: "Men's Fashion",
    subtitle: "Clothing & lifestyle",
    icon: "Shirt",
    iconImage: "https://cdn.scenesku.com/resources/mens-clothing.webp?w=100",
    banner:
      "https://cdn.scenesku.com/resources/fashion_store_hero_banner_mens_fashion.webp?w=1800",
    accent: "#1976d2",
    accent2: "#0d47a1",
    heroOverlay: "from-[#0a1929]/60 via-[#0d2f5e]/25 to-transparent",
  },
  {
    slug: "beauty-skincare",
    label: "Beauty & Skincare",
    subtitle: "Luxury & wellness",
    icon: "Flower2",
    iconImage: "https://cdn.scenesku.com/resources/skincare.webp?w=100",
    banner:
      "https://cdn.scenesku.com/resources/beauty_skincare_hero_banner_floral_luxury.webp?w=1800",
    accent: "#c2185b",
    accent2: "#7b1fa2",
    heroOverlay: "from-[#2d0a2e]/50 via-[#5c1a5c]/18 to-transparent",
  },
  {
    slug: "home-living",
    label: "Home & Living",
    subtitle: "Décor & essentials",
    icon: "Home",
    iconImage: "https://cdn.scenesku.com/resources/furniture.webp?w=100",
    banner:
      "https://cdn.scenesku.com/resources/furniture_hero_banner_modern_living_room.webp?w=1800",
    accent: "#b5924c",
    accent2: "#7c5c2e",
    heroOverlay: "from-[#1a1108]/60 via-[#3d2a10]/25 to-transparent",
  },
  {
    slug: "pet-supplies",
    label: "Pet Supplies",
    subtitle: "For your furry friends",
    icon: "PawPrint",
    iconImage: "https://cdn.scenesku.com/resources/pet-supplies.webp?w=100",
    banner: "https://cdn.scenesku.com/resources/pet-supplies-banner.webp?w=1800",
    accent: "#e65100",
    accent2: "#bf360c",
    heroOverlay: "from-[#1a0a00]/60 via-[#4e1b00]/22 to-transparent",
  },
];

export const DEFAULT_CONFIG: CategoryConfig = {
  slug: "",
  label: "All Products",
  subtitle: "Browse everything",
  icon: "Grid",
  banner:
    "https://cdn.scenesku.com/resources/electronics_gaming_hero_banner_neon_workspace.webp?w=1800",
  accent: "#007aff",
  accent2: "#6d28d9",
  heroOverlay: "from-[#0a0c1e]/90 via-[#0d1040]/50 to-transparent",
};

export function getCategoryConfig(slug: string | null | undefined): CategoryConfig {
  if (!slug) return DEFAULT_CONFIG;
  return CATEGORY_CONFIGS.find((c) => c.slug === slug) ?? DEFAULT_CONFIG;
}
