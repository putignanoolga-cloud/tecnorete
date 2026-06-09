export const dynamic = "force-dynamic";
import { db } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { Package, Plus } from "lucide-react";

export default async function AdminProductsPage() {
  const products = await db.product.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Prodotti</h1>
          <p className="text-gray-500 mt-1">{products.length} prodotti totali</p>
        </div>
        <Button asChild><Link href="/admin/products/new"><Plus className="mr-2 h-4 w-4" />Nuovo prodotto</Link></Button>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <Package className="h-16 w-16 mx-auto mb-4 opacity-30" />
          <p className="text-xl font-medium">Nessun prodotto</p>
          <p className="text-sm mt-2">Crea il primo prodotto</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Prodotto</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Categoria</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Prezzo</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Stato</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Evidenza</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Azioni</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => {
                const images = product.images as string[];
                return (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                          {images[0] ? (
                            <Image src={images[0]} alt={product.name} width={40} height={40} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-300">
                              <Package className="h-5 w-5" />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{product.name}</p>
                          <p className="text-xs text-gray-400">{product.sku || product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{product.category || "—"}</td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-gray-900 text-sm">{formatPrice(product.price)}</span>
                      {product.comparePrice && <span className="ml-2 text-xs text-gray-400 line-through">{formatPrice(product.comparePrice)}</span>}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={product.published ? "success" : "secondary"}>
                        {product.published ? "Pubblicato" : "Bozza"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={product.featured ? "default" : "outline"}>
                        {product.featured ? "Sì" : "No"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/admin/products/${product.id}`}>Modifica</Link>
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
