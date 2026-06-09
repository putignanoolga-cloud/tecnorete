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

export default function NewPagePage() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", slug: "", description: "", published: true });
  const [saving, setSaving] = useState(false);

  function set(key: string, value: any) {
    setForm(prev => {
      const next = { ...prev, [key]: value };
      if (key === "title") next.slug = "/" + slugify(value);
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      const page = await res.json();
      toast.success("Pagina creata");
      router.push(`/admin/pages/${page.id}`);
    } catch {
      toast.error("Errore nella creazione");
      setSaving(false);
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Nuova pagina</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-2xl border p-6 shadow-sm">
        <div>
          <Label>Titolo *</Label>
          <Input value={form.title} onChange={(e) => set("title", e.target.value)} required className="mt-1" placeholder="La mia pagina" />
        </div>
        <div>
          <Label>Slug *</Label>
          <Input value={form.slug} onChange={(e) => set("slug", e.target.value)} required className="mt-1" placeholder="/la-mia-pagina" />
        </div>
        <div>
          <Label>Descrizione</Label>
          <Textarea value={form.description} onChange={(e) => set("description", e.target.value)} className="mt-1" rows={3} />
        </div>
        <div className="flex items-center gap-3">
          <Switch checked={form.published} onCheckedChange={(v) => set("published", v)} id="pub" />
          <Label htmlFor="pub">Pubblica subito</Label>
        </div>
        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={saving}>{saving ? "Creazione..." : "Crea pagina"}</Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>Annulla</Button>
        </div>
      </form>
    </div>
  );
}
