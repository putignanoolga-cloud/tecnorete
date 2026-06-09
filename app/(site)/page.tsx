import { db } from "@/lib/db";
import SectionRenderer from "@/components/site/sections/SectionRenderer";
import type { ProductData, SectionData } from "@/types";

async function getHomepage() {
  try {
    return await db.page.findUnique({
      where: { slug: "/" },
      include: { sections: { orderBy: { order: "asc" } } },
    });
  } catch { return null; }
}

async function getFeaturedProducts(): Promise<ProductData[]> {
  try {
    const products = await db.product.findMany({
      where: { featured: true, published: true },
      take: 6,
      orderBy: { createdAt: "desc" },
    });
    return products.map(p => ({
      ...p,
      description: p.description ?? undefined,
      comparePrice: p.comparePrice ?? undefined,
      category: p.category ?? undefined,
      stock: p.stock ?? undefined,
      sku: p.sku ?? undefined,
      metaTitle: p.metaTitle ?? undefined,
      metaDesc: p.metaDesc ?? undefined,
      metaKeywords: p.metaKeywords ?? undefined,
      images: p.images as string[],
      videos: p.videos as string[],
      tags: p.tags as string[],
      variants: p.variants as any[],
      specs: p.specs as any[],
    }));
  } catch { return []; }
}

export default async function HomePage() {
  const [page, products] = await Promise.all([getHomepage(), getFeaturedProducts()]);

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Benvenuto nel CMS</h1>
          <p className="text-gray-600">Configura il sito dall&apos;area Admin</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {page.sections.map((section) => (
        <SectionRenderer
          key={section.id}
          section={section as unknown as SectionData}
          products={products}
        />
      ))}
    </>
  );
}
