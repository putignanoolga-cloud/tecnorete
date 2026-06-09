"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { slugify } from "@/lib/utils";

export default function NewProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "", slug: "", description: "", price: "", comparePrice: "",
    category: "", sku: "", stock: "", featured: false, published: true,
    metaTitle: "", metaDesc: "",
  });
  const [saving, setSaving] = useState(false);

  function set(key: string, value: any) {
    setForm(prev => {
      const next = { ...prev, [key]: value };
      if (key === "name") next.slug = slugify(value);
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      const product = await res.json();
      toast.success("Prodotto creato");
      router.push(`/admin/products/${product.id}`);
    } catch {
      toast.error("Errore nella creazione");
      setSaving(false);
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Nuovo prodotto</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
          <h2 className="font-semibold text-gray-900">Informazioni base</h2>
          <div>
            <Label>Nome *</Label>
            <Input value={form.name} onChange={(e) => set("name", e.target.value)} required className="mt-1" placeholder="Nome prodotto" />
          </div>
          <div>
            <Label>Slug</Label>
            <Input value={form.slug} onChange={(e) => set("slug", e.target.value)} className="mt-1" placeholder="nome-prodotto" />
          </div>
          <div>
            <Label>Descrizione</Label>
            <Textarea value={form.description} onChange={(e) => set("description", e.target.value)} className="mt-1" rows={4} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
          <h2 className="font-semibold text-gray-900">Prezzo e inventario</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Prezzo (€) *</Label>
              <Input value={form.price} onChange={(e) => set("price", e.target.value)} type="number" step="0.01" min="0" className="mt-1" placeholder="0.00" />
            </div>
            <div>
              <Label>Prezzo originale (€)</Label>
              <Input value={form.comparePrice} onChange={(e) => set("comparePrice", e.target.value)} type="number" step="0.01" min="0" className="mt-1" placeholder="0.00" />
            </div>
            <div>
              <Label>SKU</Label>
              <Input value={form.sku} onChange={(e) => set("sku", e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>Quantità in stock</Label>
              <Input value={form.stock} onChange={(e) => set("stock", e.target.value)} type="number" min="0" className="mt-1" />
            </div>
            <div>
              <Label>Categoria</Label>
              <Input value={form.category} onChange={(e) => set("category", e.target.value)} className="mt-1" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
          <h2 className="font-semibold text-gray-900">SEO</h2>
          <div>
            <Label>Meta Title</Label>
            <Input value={form.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} className="mt-1" />
          </div>
          <div>
            <Label>Meta Description</Label>
            <Input value={form.metaDesc} onChange={(e) => set("metaDesc", e.target.value)} className="mt-1" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-6 shadow-sm">
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Switch checked={form.published} onCheckedChange={(v) => set("published", v)} id="pub" />
              <Label htmlFor="pub">Pubblicato</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={form.featured} onCheckedChange={(v) => set("featured", v)} id="feat" />
              <Label htmlFor="feat">In evidenza</Label>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>{saving ? "Creazione..." : "Crea prodotto"}</Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>Annulla</Button>
        </div>
      </form>
    </div>
  );
}
