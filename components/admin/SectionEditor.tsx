"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Plus, Trash2, GripVertical } from "lucide-react";
import type { SectionData } from "@/types";

interface Props {
  section: SectionData;
  onSave: (section: SectionData) => void;
  onClose: () => void;
}

export default function SectionEditor({ section, onSave, onClose }: Props) {
  const [data, setData] = useState<SectionData>({ ...section, content: { ...(section.content as any) } });
  const [saving, setSaving] = useState(false);

  const c = data.content as any;

  function setContent(key: string, value: any) {
    setData(prev => ({ ...prev, content: { ...(prev.content as any), [key]: value } }));
  }

  function setItem(arrKey: string, index: number, field: string, value: any) {
    const arr = [...((c[arrKey] as any[]) || [])];
    arr[index] = { ...arr[index], [field]: value };
    setContent(arrKey, arr);
  }

  function addItem(arrKey: string, template: Record<string, any>) {
    setContent(arrKey, [...((c[arrKey] as any[]) || []), template]);
  }

  function removeItem(arrKey: string, index: number) {
    const arr = [...((c[arrKey] as any[]) || [])];
    arr.splice(index, 1);
    setContent(arrKey, arr);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch(`/api/sections/${data.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: data.title, content: data.content, visible: data.visible }),
      });
      if (!res.ok) throw new Error();
      const updated = await res.json();
      onSave({ ...data, ...updated });
      toast.success("Sezione salvata");
    } catch {
      toast.error("Errore nel salvataggio");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b bg-gray-50">
        <div>
          <h3 className="font-semibold text-gray-900">Modifica sezione: {section.type}</h3>
          <p className="text-xs text-gray-500 mt-0.5">ID: {section.id.slice(0, 8)}…</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Switch
              id="visible"
              checked={data.visible}
              onCheckedChange={(v) => setData(prev => ({ ...prev, visible: v }))}
            />
            <Label htmlFor="visible" className="text-sm cursor-pointer">Visibile</Label>
          </div>
          <Button variant="outline" size="sm" onClick={onClose}>Annulla</Button>
          <Button size="sm" onClick={handleSave} disabled={saving}>
            {saving ? "Salvo..." : "Salva"}
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-4">
          <Label>Titolo sezione (admin)</Label>
          <Input
            value={data.title || ""}
            onChange={(e) => setData(prev => ({ ...prev, title: e.target.value }))}
            className="mt-1"
            placeholder="Nome identificativo della sezione"
          />
        </div>

        {/* Type-specific editors */}
        {section.type === "hero" && <HeroEditor c={c} setContent={setContent} />}
        {section.type === "features" && <FeaturesEditor c={c} setContent={setContent} setItem={setItem} addItem={addItem} removeItem={removeItem} />}
        {section.type === "about" && <AboutEditor c={c} setContent={setContent} setItem={setItem} addItem={addItem} removeItem={removeItem} />}
        {section.type === "products" && <ProductsEditor c={c} setContent={setContent} />}
        {section.type === "testimonials" && <TestimonialsEditor c={c} setContent={setContent} setItem={setItem} addItem={addItem} removeItem={removeItem} />}
        {section.type === "gallery" && <GalleryEditor c={c} setContent={setContent} setItem={setItem} addItem={addItem} removeItem={removeItem} />}
        {section.type === "contact_cta" && <CTAEditor c={c} setContent={setContent} />}
        {section.type === "text" && <TextEditor c={c} setContent={setContent} />}
      </div>
    </div>
  );
}

// ========== Sub-editors ==========

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <Label className="mb-1 block">{label}</Label>
      {children}
    </div>
  );
}

function HeroEditor({ c, setContent }: any) {
  return (
    <div className="space-y-4">
      <FieldGroup label="Titolo principale">
        <Input value={c.title || ""} onChange={(e) => setContent("title", e.target.value)} />
      </FieldGroup>
      <FieldGroup label="Sottotitolo">
        <Textarea value={c.subtitle || ""} onChange={(e) => setContent("subtitle", e.target.value)} rows={3} />
      </FieldGroup>
      <div className="grid grid-cols-2 gap-4">
        <FieldGroup label="Testo bottone principale">
          <Input value={c.ctaText || ""} onChange={(e) => setContent("ctaText", e.target.value)} />
        </FieldGroup>
        <FieldGroup label="Link bottone principale">
          <Input value={c.ctaUrl || ""} onChange={(e) => setContent("ctaUrl", e.target.value)} />
        </FieldGroup>
        <FieldGroup label="Testo bottone secondario">
          <Input value={c.ctaSecondaryText || ""} onChange={(e) => setContent("ctaSecondaryText", e.target.value)} />
        </FieldGroup>
        <FieldGroup label="Link bottone secondario">
          <Input value={c.ctaSecondaryUrl || ""} onChange={(e) => setContent("ctaSecondaryUrl", e.target.value)} />
        </FieldGroup>
      </div>
      <FieldGroup label="Tipo sfondo">
        <Select value={c.backgroundType || "gradient"} onValueChange={(v) => setContent("backgroundType", v)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="gradient">Gradiente</SelectItem>
            <SelectItem value="image">Immagine</SelectItem>
            <SelectItem value="video">Video</SelectItem>
          </SelectContent>
        </Select>
      </FieldGroup>
      {c.backgroundType !== "gradient" && (
        <FieldGroup label="URL sfondo">
          <Input value={c.backgroundUrl || ""} onChange={(e) => setContent("backgroundUrl", e.target.value)} placeholder="https://..." />
        </FieldGroup>
      )}
      <FieldGroup label="Allineamento">
        <Select value={c.align || "center"} onValueChange={(v) => setContent("align", v)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Sinistra</SelectItem>
            <SelectItem value="center">Centro</SelectItem>
            <SelectItem value="right">Destra</SelectItem>
          </SelectContent>
        </Select>
      </FieldGroup>
      <div className="flex items-center gap-3">
        <Switch checked={c.overlay || false} onCheckedChange={(v) => setContent("overlay", v)} id="overlay" />
        <Label htmlFor="overlay">Overlay scuro</Label>
      </div>
    </div>
  );
}

function FeaturesEditor({ c, setContent, setItem, addItem, removeItem }: any) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <FieldGroup label="Titolo sezione">
          <Input value={c.title || ""} onChange={(e) => setContent("title", e.target.value)} />
        </FieldGroup>
        <FieldGroup label="Sottotitolo">
          <Input value={c.subtitle || ""} onChange={(e) => setContent("subtitle", e.target.value)} />
        </FieldGroup>
      </div>
      <FieldGroup label="Colonne">
        <Select value={String(c.columns || 3)} onValueChange={(v) => setContent("columns", parseInt(v))}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="2">2 colonne</SelectItem>
            <SelectItem value="3">3 colonne</SelectItem>
            <SelectItem value="4">4 colonne</SelectItem>
          </SelectContent>
        </Select>
      </FieldGroup>

      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Elementi ({(c.items || []).length})</Label>
          <Button size="sm" variant="outline" onClick={() => addItem("items", { icon: "Star", title: "Nuovo", description: "Descrizione", color: "#6366f1" })}>
            <Plus className="h-4 w-4 mr-1" />Aggiungi
          </Button>
        </div>
        <div className="space-y-3">
          {(c.items || []).map((item: any, i: number) => (
            <div key={i} className="border rounded-lg p-3 bg-gray-50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Elemento {i + 1}</span>
                <Button size="sm" variant="ghost" className="text-red-500 h-6 w-6 p-0" onClick={() => removeItem("items", i)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs">Icona (nome Lucide)</Label>
                  <Input value={item.icon || ""} onChange={(e) => setItem("items", i, "icon", e.target.value)} className="mt-0.5 h-8 text-sm" />
                </div>
                <div>
                  <Label className="text-xs">Colore</Label>
                  <div className="flex gap-1 mt-0.5">
                    <input type="color" value={item.color || "#6366f1"} onChange={(e) => setItem("items", i, "color", e.target.value)} className="h-8 w-12 rounded border cursor-pointer" />
                    <Input value={item.color || ""} onChange={(e) => setItem("items", i, "color", e.target.value)} className="h-8 text-sm" />
                  </div>
                </div>
                <div>
                  <Label className="text-xs">Titolo</Label>
                  <Input value={item.title || ""} onChange={(e) => setItem("items", i, "title", e.target.value)} className="mt-0.5 h-8 text-sm" />
                </div>
                <div>
                  <Label className="text-xs">Descrizione</Label>
                  <Input value={item.description || ""} onChange={(e) => setItem("items", i, "description", e.target.value)} className="mt-0.5 h-8 text-sm" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AboutEditor({ c, setContent, setItem, addItem, removeItem }: any) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <FieldGroup label="Titolo"><Input value={c.title || ""} onChange={(e) => setContent("title", e.target.value)} /></FieldGroup>
        <FieldGroup label="Sottotitolo"><Input value={c.subtitle || ""} onChange={(e) => setContent("subtitle", e.target.value)} /></FieldGroup>
      </div>
      <FieldGroup label="Testo">
        <Textarea value={c.text || ""} onChange={(e) => setContent("text", e.target.value)} rows={4} />
      </FieldGroup>
      <FieldGroup label="URL immagine">
        <Input value={c.image || ""} onChange={(e) => setContent("image", e.target.value)} placeholder="https://..." />
      </FieldGroup>
      <div className="grid grid-cols-2 gap-4">
        <FieldGroup label="Testo bottone"><Input value={c.ctaText || ""} onChange={(e) => setContent("ctaText", e.target.value)} /></FieldGroup>
        <FieldGroup label="Link bottone"><Input value={c.ctaUrl || ""} onChange={(e) => setContent("ctaUrl", e.target.value)} /></FieldGroup>
      </div>
      <FieldGroup label="Posizione immagine">
        <Select value={c.imagePosition || "right"} onValueChange={(v) => setContent("imagePosition", v)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Sinistra</SelectItem>
            <SelectItem value="right">Destra</SelectItem>
          </SelectContent>
        </Select>
      </FieldGroup>
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label>Statistiche</Label>
          <Button size="sm" variant="outline" onClick={() => addItem("stats", { value: "0+", label: "Label" })}>
            <Plus className="h-3.5 w-3.5 mr-1" />Aggiungi
          </Button>
        </div>
        {(c.stats || []).map((stat: any, i: number) => (
          <div key={i} className="flex gap-2 mb-2">
            <Input value={stat.value || ""} onChange={(e) => setItem("stats", i, "value", e.target.value)} placeholder="Valore" className="w-24" />
            <Input value={stat.label || ""} onChange={(e) => setItem("stats", i, "label", e.target.value)} placeholder="Label" />
            <Button size="sm" variant="ghost" className="text-red-500 shrink-0" onClick={() => removeItem("stats", i)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductsEditor({ c, setContent }: any) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <FieldGroup label="Titolo"><Input value={c.title || ""} onChange={(e) => setContent("title", e.target.value)} /></FieldGroup>
        <FieldGroup label="Sottotitolo"><Input value={c.subtitle || ""} onChange={(e) => setContent("subtitle", e.target.value)} /></FieldGroup>
      </div>
      <FieldGroup label="Categoria (lascia vuoto per tutti)">
        <Input value={c.category || ""} onChange={(e) => setContent("category", e.target.value)} />
      </FieldGroup>
      <FieldGroup label="Numero prodotti">
        <Input type="number" value={c.limit || 6} onChange={(e) => setContent("limit", parseInt(e.target.value))} min={1} max={24} />
      </FieldGroup>
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <Switch checked={c.showPrice ?? true} onCheckedChange={(v) => setContent("showPrice", v)} id="showPrice" />
          <Label htmlFor="showPrice">Mostra prezzi</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch checked={c.showButton ?? true} onCheckedChange={(v) => setContent("showButton", v)} id="showButton" />
          <Label htmlFor="showButton">Mostra bottone</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch checked={c.featured ?? false} onCheckedChange={(v) => setContent("featured", v)} id="featured" />
          <Label htmlFor="featured">Solo in evidenza</Label>
        </div>
      </div>
      <FieldGroup label="Testo bottone">
        <Input value={c.buttonText || "Acquista ora"} onChange={(e) => setContent("buttonText", e.target.value)} />
      </FieldGroup>
    </div>
  );
}

function TestimonialsEditor({ c, setContent, setItem, addItem, removeItem }: any) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <FieldGroup label="Titolo"><Input value={c.title || ""} onChange={(e) => setContent("title", e.target.value)} /></FieldGroup>
        <FieldGroup label="Sottotitolo"><Input value={c.subtitle || ""} onChange={(e) => setContent("subtitle", e.target.value)} /></FieldGroup>
      </div>
      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Testimonianze</Label>
          <Button size="sm" variant="outline" onClick={() => addItem("items", { name: "Nome", role: "Ruolo", company: "Azienda", text: "Testo della testimonianza...", image: "", rating: 5 })}>
            <Plus className="h-4 w-4 mr-1" />Aggiungi
          </Button>
        </div>
        {(c.items || []).map((item: any, i: number) => (
          <div key={i} className="border rounded-lg p-4 mb-3 bg-gray-50">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Testimonianza {i + 1}</span>
              <Button size="sm" variant="ghost" className="text-red-500 h-6 w-6 p-0" onClick={() => removeItem("items", i)}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <Input value={item.name} onChange={(e) => setItem("items", i, "name", e.target.value)} placeholder="Nome" className="h-8 text-sm" />
              <Input value={item.role} onChange={(e) => setItem("items", i, "role", e.target.value)} placeholder="Ruolo" className="h-8 text-sm" />
              <Input value={item.company} onChange={(e) => setItem("items", i, "company", e.target.value)} placeholder="Azienda" className="h-8 text-sm" />
              <Input type="number" value={item.rating} onChange={(e) => setItem("items", i, "rating", parseInt(e.target.value))} min={1} max={5} placeholder="Rating (1-5)" className="h-8 text-sm" />
            </div>
            <Textarea value={item.text} onChange={(e) => setItem("items", i, "text", e.target.value)} placeholder="Testo..." rows={2} className="text-sm" />
          </div>
        ))}
      </div>
    </div>
  );
}

function GalleryEditor({ c, setContent, setItem, addItem, removeItem }: any) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <FieldGroup label="Titolo"><Input value={c.title || ""} onChange={(e) => setContent("title", e.target.value)} /></FieldGroup>
        <FieldGroup label="Sottotitolo"><Input value={c.subtitle || ""} onChange={(e) => setContent("subtitle", e.target.value)} /></FieldGroup>
      </div>
      <FieldGroup label="Colonne">
        <Select value={String(c.columns || 3)} onValueChange={(v) => setContent("columns", parseInt(v))}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="2">2</SelectItem>
            <SelectItem value="3">3</SelectItem>
            <SelectItem value="4">4</SelectItem>
          </SelectContent>
        </Select>
      </FieldGroup>
      <div className="flex items-center gap-2">
        <Switch checked={c.lightbox ?? true} onCheckedChange={(v) => setContent("lightbox", v)} id="lightbox" />
        <Label htmlFor="lightbox">Lightbox</Label>
      </div>
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label>Immagini</Label>
          <Button size="sm" variant="outline" onClick={() => addItem("items", { url: "", alt: "", type: "image" })}>
            <Plus className="h-3.5 w-3.5 mr-1" />Aggiungi
          </Button>
        </div>
        {(c.items || []).map((item: any, i: number) => (
          <div key={i} className="flex gap-2 mb-2 items-center">
            <Input value={item.url} onChange={(e) => setItem("items", i, "url", e.target.value)} placeholder="URL immagine" className="text-sm" />
            <Input value={item.alt} onChange={(e) => setItem("items", i, "alt", e.target.value)} placeholder="Alt text" className="w-32 text-sm" />
            <Button size="sm" variant="ghost" className="text-red-500 shrink-0" onClick={() => removeItem("items", i)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function CTAEditor({ c, setContent }: any) {
  return (
    <div className="space-y-4">
      <FieldGroup label="Titolo"><Input value={c.title || ""} onChange={(e) => setContent("title", e.target.value)} /></FieldGroup>
      <FieldGroup label="Sottotitolo">
        <Textarea value={c.subtitle || ""} onChange={(e) => setContent("subtitle", e.target.value)} rows={2} />
      </FieldGroup>
      <div className="grid grid-cols-2 gap-4">
        <FieldGroup label="Testo bottone"><Input value={c.ctaText || ""} onChange={(e) => setContent("ctaText", e.target.value)} /></FieldGroup>
        <FieldGroup label="Link bottone"><Input value={c.ctaUrl || ""} onChange={(e) => setContent("ctaUrl", e.target.value)} /></FieldGroup>
      </div>
      <FieldGroup label="Tipo sfondo">
        <Select value={c.backgroundType || "gradient"} onValueChange={(v) => setContent("backgroundType", v)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="gradient">Gradiente</SelectItem>
            <SelectItem value="color">Colore</SelectItem>
            <SelectItem value="image">Immagine</SelectItem>
          </SelectContent>
        </Select>
      </FieldGroup>
      {c.backgroundType === "color" && (
        <FieldGroup label="Colore">
          <div className="flex gap-2">
            <input type="color" value={c.backgroundColor || "#6366f1"} onChange={(e) => setContent("backgroundColor", e.target.value)} className="h-10 w-14 rounded border cursor-pointer" />
            <Input value={c.backgroundColor || ""} onChange={(e) => setContent("backgroundColor", e.target.value)} />
          </div>
        </FieldGroup>
      )}
      {c.backgroundType === "image" && (
        <FieldGroup label="URL immagine sfondo">
          <Input value={c.backgroundImage || ""} onChange={(e) => setContent("backgroundImage", e.target.value)} placeholder="https://..." />
        </FieldGroup>
      )}
    </div>
  );
}

function TextEditor({ c, setContent }: any) {
  return (
    <div className="space-y-4">
      <FieldGroup label="Titolo"><Input value={c.title || ""} onChange={(e) => setContent("title", e.target.value)} /></FieldGroup>
      <FieldGroup label="Testo (HTML supportato)">
        <Textarea value={c.body || ""} onChange={(e) => setContent("body", e.target.value)} rows={8} className="font-mono text-sm" />
      </FieldGroup>
      <FieldGroup label="Allineamento">
        <Select value={c.align || "left"} onValueChange={(v) => setContent("align", v)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Sinistra</SelectItem>
            <SelectItem value="center">Centro</SelectItem>
            <SelectItem value="right">Destra</SelectItem>
          </SelectContent>
        </Select>
      </FieldGroup>
    </div>
  );
}
