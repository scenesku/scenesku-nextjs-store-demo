import {
  getScenePacksByCategory,
  getScenePackById,
  adaptScenePacks,
  adaptScenePack,
  getAllScenePacks,
} from "./scenesku-api";
import type { ScenePackUIItem, Category } from "./types";
import { CATEGORY_CONFIGS } from "./categories";

export interface StoreData {
  categories: Category[];
  packs: ScenePackUIItem[];
}

export function getHardcodedCategories(): Category[] {
  return CATEGORY_CONFIGS.map((c) => ({
    id: c.slug,
    title: c.label,
    subtitle: c.subtitle,
    icon: c.icon,
  }));
}

export async function getPacksForCategory(slug: string | null): Promise<ScenePackUIItem[]> {
  if (!slug) {
    const result = await getAllScenePacks(1, 12);
    return adaptScenePacks(result.data);
  }
  const result = await getScenePacksByCategory(slug, 1, 12);
  return adaptScenePacks(result.data);
}

export async function getScenePackDetail(id: string): Promise<ScenePackUIItem> {
  const pack = await getScenePackById(id);
  return adaptScenePack(pack);
}

export async function getRelatedScenePacks(
  excludeId: string,
  categorySlug: string | null,
): Promise<ScenePackUIItem[]> {
  const result = categorySlug
    ? await getScenePacksByCategory(categorySlug, 1, 10)
    : await getAllScenePacks(1, 10);
  return adaptScenePacks(result.data.filter((p) => p.id !== excludeId).slice(0, 4));
}
