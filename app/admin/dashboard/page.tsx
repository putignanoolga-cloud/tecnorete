export const dynamic = "force-dynamic";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { FileText, Package, Image, MessageSquare, Users, Eye, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

async function getStats() {
  const [pages, products, media, submissions, unread, users] = await Promise.all([
    db.page.count(),
    db.product.count(),
    db.media.count(),
    db.formSubmission.count(),
    db.formSubmission.count({ where: { read: false } }),
    db.user.count(),
  ]);
  return { pages, products, media, submissions, unread, users };
}

async function getRecentSubmissions() {
  return db.formSubmission.findMany({ orderBy: { createdAt: "desc" }, take: 5 });
}

async function getRecentProducts() {
  return db.product.findMany({ orderBy: { createdAt: "desc" }, take: 5 });
}

export default async function DashboardPage() {
  const session = await auth();
  const [stats, submissions, products] = await Promise.all([
    getStats(),
    getRecentSubmissions(),
    getRecentProducts(),
  ]);

  const statCards = [
    { label: "Pagine", value: stats.pages, icon: FileText, href: "/admin/pages", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Prodotti", value: stats.products, icon: Package, href: "/admin/products", color: "text-green-600", bg: "bg-green-50" },
    { label: "Media", value: stats.media, icon: Image, href: "/admin/media", color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Messaggi", value: stats.submissions, icon: MessageSquare, href: "/admin/submissions", color: "text-orange-600", bg: "bg-orange-50", badge: stats.unread },
    { label: "Utenti", value: stats.users, icon: Users, href: "/admin/users", color: "text-pink-600", bg: "bg-pink-50" },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Benvenuto, {session?.user?.name?.split(" ")[0] || "Admin"} 👋
        </h1>
        <p className="text-gray-500 mt-1">Ecco una panoramica del tuo sito</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {statCards.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer group">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  {stat.badge ? (
                    <Badge className="bg-red-500 text-white text-xs">{stat.badge}</Badge>
                  ) : null}
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500 group-hover:text-primary transition-colors">{stat.label}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent messages */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Ultimi messaggi</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/submissions">Vedi tutti <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            {submissions.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-4">Nessun messaggio</p>
            ) : (
              <div className="space-y-3">
                {submissions.map((sub) => {
                  const data = sub.data as any;
                  return (
                    <div key={sub.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${sub.read ? "bg-gray-300" : "bg-blue-500"}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{data?.name || "Anonimo"}</p>
                        <p className="text-xs text-gray-500 truncate">{data?.subject || data?.message || "Nessun oggetto"}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(sub.createdAt).toLocaleDateString("it-IT", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent products */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Prodotti recenti</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/products">Vedi tutti <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            {products.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-4">Nessun prodotto</p>
            ) : (
              <div className="space-y-3">
                {products.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                      <p className="text-xs text-gray-500">€{product.price.toFixed(2)}</p>
                    </div>
                    <Badge variant={product.published ? "success" : "secondary"}>
                      {product.published ? "Pubblicato" : "Bozza"}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Azioni rapide</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button asChild><Link href="/admin/pages">+ Nuova pagina</Link></Button>
              <Button variant="outline" asChild><Link href="/admin/products/new">+ Nuovo prodotto</Link></Button>
              <Button variant="outline" asChild><Link href="/admin/media">+ Carica media</Link></Button>
              <Button variant="outline" asChild><Link href="/admin/theme">Modifica tema</Link></Button>
              <Button variant="outline" asChild><Link href="/" target="_blank"><Eye className="mr-2 h-4 w-4" />Vedi sito</Link></Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
