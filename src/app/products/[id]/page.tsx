import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getScenePackDetail, getRelatedScenePacks } from "@/lib/data-loader";
import { ProductDetail } from "@/components/ProductDetail";

export const revalidate = 3600;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const pack = await getScenePackDetail(id);
    return {
      title: pack.title,
      description: pack.description,
      openGraph: {
        title: pack.title,
        description: pack.description,
        images: pack.imageUrl ? [{ url: pack.imageUrl }] : [],
      },
    };
  } catch {
    return { title: "Scene Pack" };
  }
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  let pack;
  try {
    pack = await getScenePackDetail(id);
  } catch {
    notFound();
  }

  const related = await getRelatedScenePacks(id, pack.categoryIds[0]).catch(() => []);

  return <ProductDetail pack={pack} related={related} />;
}
