/* ------------------------------------------------------------------ */
/*  SceneSKU API types — mirror API response shapes exactly            */
/* ------------------------------------------------------------------ */

export interface ScenePackImage {
  id: string;
  index: number;
  title: string;
  image_url: string;
  thumbnail_url: string;
}

export interface ScenePackCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface ScenePackProductData {
  product_title: string;
  short_description: string;
  long_description: string;
  price: string;
  tags: string[];
  categories: string[];
  options: Record<string, string[]>;
  bullet_points: string[];
}

export interface ScenePack {
  id: string;
  state: string;
  categories: ScenePackCategory[];
  images: ScenePackImage[];
  product_data: ScenePackProductData;
}

export interface ScenePacksResponse {
  data: ScenePack[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
}

export interface SceneCategoryResponse {
  data: ScenePackCategory[];
}

/* ------------------------------------------------------------------ */
/*  UI adapter type — stable shape passed to all components            */
/* ------------------------------------------------------------------ */

export interface ScenePackUIItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  tags: string[];
  imageUrl: string;       // image_url of first image — used on product cards
  images: string[];       // image_url per image — used for large detail preview
  thumbnails: string[];   // thumbnail_url per image — used for detail thumbnail strip
  categoryIds: string[];
  bulletPoints: string[];
}

/* ------------------------------------------------------------------ */
/*  Category — compatible with CategoryGrid props                      */
/* ------------------------------------------------------------------ */

export interface Category {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  icon: string;
}

/* ------------------------------------------------------------------ */
/*  Cart                                                               */
/* ------------------------------------------------------------------ */

export interface CartItem {
  cartItemId: string;
  productId: string;
  title: string;
  price: number;
  imageUrl: string;
  quantity: number;
}
