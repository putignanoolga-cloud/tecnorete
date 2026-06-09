export const dynamic = "force-dynamic";
import { db } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Plus, Lock, ExternalLink } from "lucide-react";

export default async function AdminPagesPage() {
  const pages = await db.page.findMany({
    orderBy: { createdAt: "asc" },
    include: { _count: { select: { sections: true } } },
  });

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pagine</h1>
          <p className="text-gray-500 mt-1">Gestisci le pagine del tuo sito</p>
        </div>
        <Link href="/admin/pages/new">
          <Button><Plus className="mr-2 h-4 w-4" />Nuova pagina</Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {pages.map((page) => (
          <Card key={page.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${page.isSystem ? "bg-indigo-50" : "bg-gray-50"}`}>
                    {page.isSystem ? <Lock className="h-5 w-5 text-indigo-500" /> : <FileText className="h-5 w-5 text-gray-500" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900">{page.title}</h3>
                      {page.isSystem && <Badge variant="secondary" className="text-xs">Sistema</Badge>}
                      <Badge variant={page.published ? "success" : "secondary"}>
                        {page.published ? "Pubblicata" : "Bozza"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">{page.slug}</code>
                      <span className="text-xs text-gray-400">{page._count.sections} sezioni</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href={page.slug} target="_blank"><ExternalLink className="h-4 w-4" /></a>
                  </Button>
                  <Button size="sm" asChild>
                    <Link href={`/admin/pages/${page.id}`}>Modifica</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {pages.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <FileText className="h-16 w-16 mx-auto mb-4 opacity-30" />
            <p className="text-xl font-medium">Nessuna pagina</p>
            <p className="mt-2 text-sm">Crea la prima pagina per iniziare</p>
          </div>
        )}
      </div>
    </div>
  );
}
