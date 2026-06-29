import type {
  ScenePack,
  ScenePacksResponse,
  SceneCategoryResponse,
  ScenePackUIItem,
  Category,
} from "./types";

const BASE_URL = "https://scenesku.com";
const API_KEY = process.env.SCENESKU_API_KEY ?? "";

async function apiFetch<T>(path: string, revalidate = 3600): Promise<T> {
  if (!API_KEY) {
    throw new Error(
      "SCENESKU_API_KEY is not set. Add it to your .env.local file.",
    );
  }
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    next: { revalidate, tags: ["scenesku"] },
  });
  if (!res.ok) {
    throw new Error(`SceneSKU API error ${res.status} for ${path}`);
  }
  return res.json() as Promise<T>;
}

/* ------------------------------------------------------------------ */
/*  API functions                                                      */
/* ------------------------------------------------------------------ */

export async function getScenePackCategories(): Promise<Category[]> {
  const resp = await apiFetch<SceneCategoryResponse>("/api/v1/categories");
  return resp.data.map((c) => ({
    id: c.slug,
    title: c.name,
    subtitle: c.description ?? "",
    icon: CATEGORY_ICON_MAP[c.slug] ?? "Image",
  }));
}

export async function getScenePacksByCategory(
  slug: string,
  page = 1,
  perPage = 24,
): Promise<ScenePacksResponse> {
  return apiFetch<ScenePacksResponse>(
    `/api/v1/categories/${slug}/scene-packs?page=${page}&per_page=${perPage}`,
  );
}

export async function getScenePackById(id: string): Promise<ScenePack> {
  const resp = await apiFetch<{ data: ScenePack }>(
    `/api/v1/scene-packs/${id}`,
  );
  return resp.data;
}

export async function getAllScenePacks(
  page = 1,
  perPage = 24,
): Promise<ScenePacksResponse> {
  return apiFetch<ScenePacksResponse>(
    `/api/v1/scene-packs?page=${page}&per_page=${perPage}`,
  );
}

/* ------------------------------------------------------------------ */
/*  Adapters: API shape → UI shape                                     */
/* ------------------------------------------------------------------ */

export function adaptScenePack(pack: ScenePack): ScenePackUIItem {
  const pd = pack.product_data;
  const firstImage = pack.images?.[0];
  return {
    id: pack.id,
    title: pd?.product_title ?? "Scene Pack",
    subtitle: pd?.categories?.[0] ?? "Scene pack",
    description: pd?.long_description ?? pd?.short_description ?? "",
    price: pd?.price ? parseFloat(pd.price) : 0,
    tags: pd?.tags ?? [],
    imageUrl: firstImage?.image_url ?? "",
    images: pack.images?.map((img) => img.image_url) ?? [],
    thumbnails: pack.images?.map((img) => img.thumbnail_url) ?? [],
    categoryIds: pack.categories?.map((c) => c.slug) ?? [],
    bulletPoints: pd?.bullet_points ?? [],
  };
}

export function adaptScenePacks(packs: ScenePack[]): ScenePackUIItem[] {
  return packs.map(adaptScenePack);
}

/* ------------------------------------------------------------------ */
/*  Lucide icon map for category slugs                                 */
/* ------------------------------------------------------------------ */

const CATEGORY_ICON_MAP: Record<string, string> = {
  electronics: "Cpu",
  studio: "Camera",
  workspace: "Monitor",
  lighting: "Zap",
  audio: "Headphones",
  gaming: "Gamepad2",
  lifestyle: "Layers",
  outdoor: "Sun",
};
