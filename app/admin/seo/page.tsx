export const dynamic = "force-dynamic";
import { db } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, ExternalLink } from "lucide-react";

export default async function AdminSEOPage() {
  const pages = await db.page.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">SEO Management</h1>
        <p className="text-gray-500 mt-1">Gestisci i meta tag di tutte le pagine</p>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Pagina</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Meta Title</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Meta Description</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Stato</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {pages.map((page) => (
              <tr key={page.id} className="hover:bg-gray-50">
                <td className="px-5 py-4">
                  <p className="font-medium text-gray-900">{page.title}</p>
                  <code className="text-xs text-gray-400">{page.slug}</code>
                </td>
                <td className="px-5 py-4 text-sm text-gray-600 max-w-xs">
                  {page.metaTitle ? (
                    <span className="truncate block">{page.metaTitle}</span>
                  ) : (
                    <span className="text-gray-300 italic">Non impostato</span>
                  )}
                </td>
                <td className="px-5 py-4 text-sm text-gray-600 max-w-xs">
                  {page.metaDesc ? (
                    <span className="truncate block">{page.metaDesc}</span>
                  ) : (
                    <span className="text-gray-300 italic">Non impostata</span>
                  )}
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-1">
                    <Badge variant={page.metaTitle ? "success" : "warning"} className="text-xs">
                      {page.metaTitle ? "Title ✓" : "Title ✗"}
                    </Badge>
                    <Badge variant={page.metaDesc ? "success" : "warning"} className="text-xs">
                      {page.metaDesc ? "Desc ✓" : "Desc ✗"}
                    </Badge>
                  </div>
                </td>
                <td className="px-5 py-4 text-right">
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/admin/pages/${page.id}?tab=seo`}>Modifica</Link>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 p-5 bg-blue-50 rounded-2xl border border-blue-100">
        <div className="flex items-start gap-3">
          <Search className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">Consigli SEO</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Meta title: 50-60 caratteri ideali</li>
              <li>• Meta description: 150-160 caratteri ideali</li>
              <li>• Usa parole chiave naturalmente nel contenuto</li>
              <li>• Ogni pagina deve avere un titolo unico</li>
              <li>• Aggiungi OG Image per i social media</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
