"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, ExternalLink } from "lucide-react";
import { slugify } from "@/lib/utils";

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [form, setForm] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.json())
      .then(data => setForm({
        ...data,
        images: data.images || [],
        videos: data.videos || [],
        tags: (data.tags || []).join(", "),
        variants: data.variants || [],
        specs: data.specs || [],
      }));
  }, [id]);

  function set(key: string, value: any) {
    setForm((prev: any) => {
      const next = { ...prev, [key]: value };
      if (key === "name" && !prev.slug) next.slug = slugify(value);
      return next;
    });
  }

  function setVariant(i: number, field: string, value: any) {
    const v = [...form.variants];
    v[i] = { ...v[i], [field]: value };
    setForm((prev: any) => ({ ...prev, variants: v }));
  }

  function setSpec(i: number, field: string, value: any) {
    const s = [...form.specs];
    s[i] = { ...s[i], [field]: value };
    setForm((prev: any) => ({ ...prev, specs: s }));
  }

  async function handleSave() {
    setSaving(true);
    try {
      const payload = {
        ...form,
        tags: typeof form.tags === "string" ? form.tags.split(",").map((t: string) => t.trim()).filter(Boolean) : form.tags,
      };
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      toast.success("Prodotto salvato");
    } catch {
      toast.error("Errore nel salvataggio");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Eliminare questo prodotto?")) return;
    setDeleting(true);
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    toast.success("Prodotto eliminato");
    router.push("/admin/products");
  }

  if (!form) return <div className="p-8 text-center text-gray-400">Caricamento...</div>;

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{form.name}</h1>
          <p className="text-gray-400 text-sm mt-1">{form.slug}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a href={`/products/${form.slug}`} target="_blank"><ExternalLink className="h-4 w-4 mr-2" />Vedi</a>
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
            {deleting ? "..." : "Elimina"}
          </Button>
          <Button onClick={handleSave} disabled={saving}>{saving ? "Salvando..." : "Salva"}</Button>
        </div>
      </div>

      <Tabs defaultValue="info">
        <TabsList className="mb-6">
          <TabsTrigger value="info">Informazioni</TabsTrigger>
          <TabsTrigger value="media">Immagini</TabsTrigger>
          <TabsTrigger value="variants">Varianti</TabsTrigger>
          <TabsTrigger value="specs">Specifiche</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
        </TabsList>

        <TabsContent value="info" className="space-y-4">
          <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Nome *</Label>
                <Input value={form.name} onChange={(e) => set("name", e.target.value)} className="mt-1" />
              </div>
              <div>
                <Label>Slug</Label>
                <Input value={form.slug} onChange={(e) => set("slug", e.target.value)} className="mt-1" />
              </div>
            </div>
            <div>
              <Label>Descrizione</Label>
              <Textarea value={form.description || ""} onChange={(e) => set("description", e.target.value)} className="mt-1" rows={5} />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>Prezzo (€)</Label>
                <Input value={form.price} onChange={(e) => set("price", e.target.value)} type="number" step="0.01" className="mt-1" />
              </div>
              <div>
                <Label>Prezzo originale (€)</Label>
                <Input value={form.comparePrice || ""} onChange={(e) => set("comparePrice", e.target.value)} type="number" step="0.01" className="mt-1" />
              </div>
              <div>
                <Label>Stock</Label>
                <Input value={form.stock || ""} onChange={(e) => set("stock", e.target.value)} type="number" className="mt-1" />
              </div>
              <div>
                <Label>SKU</Label>
                <Input value={form.sku || ""} onChange={(e) => set("sku", e.target.value)} className="mt-1" />
              </div>
              <div>
                <Label>Categoria</Label>
                <Input value={form.category || ""} onChange={(e) => set("category", e.target.value)} className="mt-1" />
              </div>
              <div>
                <Label>Tag (virgola)</Label>
                <Input value={form.tags || ""} onChange={(e) => set("tags", e.target.value)} className="mt-1" placeholder="tag1, tag2" />
              </div>
            </div>
            <div className="flex gap-6">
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
        </TabsContent>

        <TabsContent value="media" className="space-y-4">
          <div className="bg-white rounded-2xl border p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Immagini</h3>
              <Button size="sm" variant="outline" onClick={() => set("images", [...(form.images || []), ""])}>
                <Plus className="h-4 w-4 mr-1" />Aggiungi URL
              </Button>
            </div>
            {(form.images || []).map((url: string, i: number) => (
              <div key={i} className="flex gap-2 mb-2">
                <Input
                  value={url}
                  onChange={(e) => { const imgs = [...form.images]; imgs[i] = e.target.value; set("images", imgs); }}
                  placeholder="https://..."
                  className="text-sm"
                />
                <Button size="sm" variant="ghost" className="text-red-500" onClick={() => { const imgs = form.images.filter((_: any, j: number) => j !== i); set("images", imgs); }}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="variants" className="space-y-4">
          <div className="bg-white rounded-2xl border p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Varianti</h3>
              <Button size="sm" variant="outline" onClick={() => setForm((prev: any) => ({ ...prev, variants: [...prev.variants, { name: "Taglia", options: [] }] }))}>
                <Plus className="h-4 w-4 mr-1" />Aggiungi variante
              </Button>
            </div>
            {(form.variants || []).map((v: any, i: number) => (
              <div key={i} className="border rounded-lg p-4 mb-3">
                <div className="flex gap-2 mb-2">
                  <Input value={v.name} onChange={(e) => setVariant(i, "name", e.target.value)} placeholder="Nome variante (es. Taglia)" className="w-40" />
                  <Button size="sm" variant="ghost" className="text-red-500" onClick={() => setForm((prev: any) => ({ ...prev, variants: prev.variants.filter((_: any, j: number) => j !== i) }))}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <Input
                  value={(v.options || []).join(", ")}
                  onChange={(e) => setVariant(i, "options", e.target.value.split(",").map((o: string) => o.trim()))}
                  placeholder="S, M, L, XL"
                />
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="specs">
          <div className="bg-white rounded-2xl border p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Specifiche tecniche</h3>
              <Button size="sm" variant="outline" onClick={() => setForm((prev: any) => ({ ...prev, specs: [...prev.specs, { label: "", value: "" }] }))}>
                <Plus className="h-4 w-4 mr-1" />Aggiungi
              </Button>
            </div>
            {(form.specs || []).map((s: any, i: number) => (
              <div key={i} className="flex gap-2 mb-2">
                <Input value={s.label} onChange={(e) => setSpec(i, "label", e.target.value)} placeholder="Label" className="w-40" />
                <Input value={s.value} onChange={(e) => setSpec(i, "value", e.target.value)} placeholder="Valore" />
                <Button size="sm" variant="ghost" className="text-red-500 shrink-0" onClick={() => setForm((prev: any) => ({ ...prev, specs: prev.specs.filter((_: any, j: number) => j !== i) }))}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="seo">
          <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
            <div>
              <Label>Meta Title</Label>
              <Input value={form.metaTitle || ""} onChange={(e) => set("metaTitle", e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>Meta Description</Label>
              <Textarea value={form.metaDesc || ""} onChange={(e) => set("metaDesc", e.target.value)} className="mt-1" rows={3} />
            </div>
            <div>
              <Label>Keywords</Label>
              <Input value={form.metaKeywords || ""} onChange={(e) => set("metaKeywords", e.target.value)} className="mt-1" />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex justify-end">
        <Button onClick={handleSave} disabled={saving} size="lg">{saving ? "Salvando..." : "Salva prodotto"}</Button>
      </div>
    </div>
  );
}
