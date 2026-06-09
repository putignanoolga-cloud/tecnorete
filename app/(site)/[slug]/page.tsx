import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import SectionRenderer from "@/components/site/sections/SectionRenderer";
import type { SectionData } from "@/types";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await db.page.findUnique({ where: { slug: `/${slug}` } }).catch(() => null);
  if (!page) return { title: "Pagina non trovata" };
  return { title: page.metaTitle || page.title, description: page.metaDesc || undefined };
}

export default async function DynamicPage({ params }: Props) {
  const { slug } = await params;
  const page = await db.page.findUnique({
    where: { slug: `/${slug}` },
    include: { sections: { orderBy: { order: "asc" } } },
  }).catch(() => null);

  if (!page || !page.published) notFound();

  return (
    <>
      {page.sections.length === 0 ? (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{page.title}</h1>
            {page.description && <p className="text-gray-600">{page.description}</p>}
          </div>
        </div>
      ) : (
        page.sections.map((section) => (
          <SectionRenderer key={section.id} section={section as unknown as SectionData} />
        ))
      )}
    </>
  );
}
