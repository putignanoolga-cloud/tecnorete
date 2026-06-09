import { db } from "@/lib/db";
import SectionRenderer from "@/components/site/sections/SectionRenderer";
import type { SectionData } from "@/types";

export default async function AboutPage() {
  const page = await db.page.findUnique({
    where: { slug: "/about" },
    include: { sections: { orderBy: { order: "asc" } } },
  }).catch(() => null);

  if (!page || page.sections.length === 0) {
    return (
      <div className="min-h-screen">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-24">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">Chi siamo</h1>
            <p className="text-xl text-indigo-200">Scopri la nostra storia e i nostri valori</p>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 py-16">
          <p className="text-gray-600 text-center">Aggiungi le sezioni di questa pagina dall&apos;area Admin.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {page.sections.map((section) => (
        <SectionRenderer key={section.id} section={section as unknown as SectionData} />
      ))}
    </>
  );
}
