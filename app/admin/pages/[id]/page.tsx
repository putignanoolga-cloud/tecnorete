"use client";
import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Plus, Trash2, Eye, EyeOff, Copy, GripVertical, ChevronUp, ChevronDown, Pencil, X
} from "lucide-react";
import SectionEditor from "@/components/admin/SectionEditor";
import type { SectionData } from "@/types";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const SECTION_TYPES = [
  { type: "hero", label: "Hero" },
  { type: "features", label: "Caratteristiche" },
  { type: "about", label: "Chi siamo" },
  { type: "products", label: "Prodotti" },
  { type: "testimonials", label: "Testimonianze" },
  { type: "gallery", label: "Galleria" },
  { type: "contact_cta", label: "CTA Contatti" },
  { type: "text", label: "Testo libero" },
];

const DEFAULT_CONTENT: Record<string, any> = {
  hero: { title: "Nuovo titolo", subtitle: "Sottotitolo", ctaText: "Scopri", ctaUrl: "#", backgroundType: "gradient", align: "center", overlay: false, overlayOpacity: 0.5 },
  features: { title: "Caratteristiche", subtitle: "Perché sceglierci", columns: 3, items: [{ icon: "Star", title: "Caratteristica", description: "Descrizione", color: "#6366f1" }] },
  about: { title: "Chi siamo", subtitle: "La nostra storia", text: "Testo...", image: "", imagePosition: "right", ctaText: "Scopri", ctaUrl: "#", stats: [] },
  products: { title: "Prodotti", subtitle: "Scopri", limit: 6, showPrice: true, showButton: true, buttonText: "Acquista", featured: false },
  testimonials: { title: "Testimonianze", subtitle: "Cosa dicono", items: [{ name: "Mario Rossi", role: "CEO", company: "Azienda", text: "Ottimo prodotto!", image: "", rating: 5 }] },
  gallery: { title: "Galleria", subtitle: "I nostri lavori", columns: 3, lightbox: true, items: [] },
  contact_cta: { title: "Contattaci", subtitle: "Siamo qui per te", ctaText: "Contattaci", ctaUrl: "/contact", backgroundType: "gradient", backgroundColor: "#6366f1", backgroundImage: "" },
  text: { title: "", body: "<p>Testo libero...</p>", align: "left" },
};

function SortableSection({ section, onEdit, onDelete, onToggle, onDuplicate }: {
  section: SectionData;
  onEdit: (s: SectionData) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onDuplicate: (s: SectionData) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: section.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  return (
    <div ref={setNodeRef} style={style} className={`flex items-center gap-3 p-3 border rounded-xl bg-white hover:shadow-sm transition-shadow ${!section.visible ? "opacity-60" : ""}`}>
      <button {...attributes} {...listeners} className="cursor-grab text-gray-300 hover:text-gray-500 touch-none">
        <GripVertical className="h-5 w-5" />
      </button>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{section.title || section.type}</p>
        <p className="text-xs text-gray-400">{section.type}</p>
      </div>
      <div className="flex items-center gap-1">
        <button onClick={() => onToggle(section.id)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700" title={section.visible ? "Nascondi" : "Mostra"}>
          {section.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
        </button>
        <button onClick={() => onDuplicate(section)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700" title="Duplica">
          <Copy className="h-4 w-4" />
        </button>
        <button onClick={() => onEdit(section)} className="p-1.5 rounded-lg hover:bg-indigo-50 text-gray-400 hover:text-indigo-600" title="Modifica">
          <Pencil className="h-4 w-4" />
        </button>
        <button onClick={() => onDelete(section.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600" title="Elimina">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function PageEditorPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [page, setPage] = useState<any>(null);
  const [sections, setSections] = useState<SectionData[]>([]);
  const [editingSection, setEditingSection] = useState<SectionData | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showAddSection, setShowAddSection] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    if (id === "new") { setLoading(false); return; }
    fetch(`/api/pages/${id}`)
      .then(r => r.json())
      .then(data => {
        setPage(data);
        setSections((data.sections || []).sort((a: SectionData, b: SectionData) => a.order - b.order));
      })
      .finally(() => setLoading(false));
  }, [id]);

  async function savePage() {
    setSaving(true);
    try {
      await fetch(`/api/pages/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(page),
      });
      toast.success("Pagina salvata");
    } catch {
      toast.error("Errore nel salvataggio");
    } finally {
      setSaving(false);
    }
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = sections.findIndex(s => s.id === active.id);
    const newIndex = sections.findIndex(s => s.id === over.id);
    const reordered = arrayMove(sections, oldIndex, newIndex).map((s, i) => ({ ...s, order: i }));
    setSections(reordered);
    await fetch("/api/sections/reorder", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sections: reordered.map(s => ({ id: s.id, order: s.order })) }),
    });
  }

  async function addSection(type: string) {
    const res = await fetch("/api/sections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pageId: id, type, content: DEFAULT_CONTENT[type] || {}, title: SECTION_TYPES.find(s => s.type === type)?.label }),
    });
    const section = await res.json();
    setSections(prev => [...prev, section]);
    setShowAddSection(false);
    toast.success("Sezione aggiunta");
  }

  async function deleteSection(sectionId: string) {
    await fetch(`/api/sections/${sectionId}`, { method: "DELETE" });
    setSections(prev => prev.filter(s => s.id !== sectionId));
    if (editingSection?.id === sectionId) setEditingSection(null);
    toast.success("Sezione eliminata");
  }

  async function toggleSection(sectionId: string) {
    const section = sections.find(s => s.id === sectionId)!;
    const res = await fetch(`/api/sections/${sectionId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...section, visible: !section.visible }),
    });
    const updated = await res.json();
    setSections(prev => prev.map(s => s.id === sectionId ? { ...s, visible: updated.visible } : s));
  }

  async function duplicateSection(section: SectionData) {
    const res = await fetch("/api/sections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pageId: id, type: section.type, content: section.content, title: `${section.title} (copia)` }),
    });
    const newSection = await res.json();
    setSections(prev => [...prev, newSection]);
    toast.success("Sezione duplicata");
  }

  function handleSectionSaved(updated: SectionData) {
    setSections(prev => prev.map(s => s.id === updated.id ? updated : s));
    setEditingSection(null);
  }

  if (loading) return <div className="p-8 text-center text-gray-400">Caricamento...</div>;
  if (!page) return <div className="p-8 text-center text-gray-400">Pagina non trovata</div>;

  return (
    <div className="flex h-full">
      {/* Left panel */}
      <div className="flex flex-col w-80 border-r bg-white">
        <div className="flex items-center justify-between p-4 border-b">
          <div>
            <h2 className="font-bold text-gray-900">{page.title}</h2>
            <code className="text-xs text-gray-400">{page.slug}</code>
          </div>
          <Button size="sm" onClick={savePage} disabled={saving}>{saving ? "..." : "Salva"}</Button>
        </div>

        {/* Sections list */}
        <div className="flex-1 overflow-y-auto p-3">
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-2">
                {sections.map(section => (
                  <SortableSection
                    key={section.id}
                    section={section}
                    onEdit={setEditingSection}
                    onDelete={deleteSection}
                    onToggle={toggleSection}
                    onDuplicate={duplicateSection}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>

          {sections.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              <p className="text-sm">Nessuna sezione</p>
              <p className="text-xs mt-1">Aggiungi la prima sezione</p>
            </div>
          )}
        </div>

        {/* Add section button */}
        <div className="p-3 border-t">
          <Button className="w-full" variant="outline" onClick={() => setShowAddSection(!showAddSection)}>
            <Plus className="mr-2 h-4 w-4" />Aggiungi sezione
          </Button>
          {showAddSection && (
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {SECTION_TYPES.map(({ type, label }) => (
                <button
                  key={type}
                  onClick={() => addSection(type)}
                  className="text-left px-3 py-2 text-xs font-medium text-gray-700 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right panel: section editor OR page settings */}
      <div className="flex-1 overflow-y-auto">
        {editingSection ? (
          <SectionEditor
            section={editingSection}
            onSave={handleSectionSaved}
            onClose={() => setEditingSection(null)}
          />
        ) : (
          <div className="p-6 max-w-2xl">
            <Tabs defaultValue="settings">
              <TabsList>
                <TabsTrigger value="settings">Impostazioni</TabsTrigger>
                <TabsTrigger value="seo">SEO</TabsTrigger>
              </TabsList>
              <TabsContent value="settings" className="space-y-4 pt-4">
                <div>
                  <Label>Titolo</Label>
                  <Input value={page.title} onChange={(e) => setPage((p: any) => ({ ...p, title: e.target.value }))} className="mt-1" />
                </div>
                <div>
                  <Label>Slug</Label>
                  <Input value={page.slug} onChange={(e) => setPage((p: any) => ({ ...p, slug: e.target.value }))} className="mt-1" disabled={page.isSystem} />
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={page.published} onCheckedChange={(v) => setPage((p: any) => ({ ...p, published: v }))} id="pub" />
                  <Label htmlFor="pub">Pagina pubblicata</Label>
                </div>
                <Button onClick={savePage} disabled={saving}>{saving ? "Salvando..." : "Salva impostazioni"}</Button>
              </TabsContent>
              <TabsContent value="seo" className="space-y-4 pt-4">
                <div>
                  <Label>Meta Title</Label>
                  <Input value={page.metaTitle || ""} onChange={(e) => setPage((p: any) => ({ ...p, metaTitle: e.target.value }))} className="mt-1" />
                </div>
                <div>
                  <Label>Meta Description</Label>
                  <Input value={page.metaDesc || ""} onChange={(e) => setPage((p: any) => ({ ...p, metaDesc: e.target.value }))} className="mt-1" />
                </div>
                <div>
                  <Label>Keywords</Label>
                  <Input value={page.metaKeywords || ""} onChange={(e) => setPage((p: any) => ({ ...p, metaKeywords: e.target.value }))} className="mt-1" />
                </div>
                <div>
                  <Label>OG Image URL</Label>
                  <Input value={page.ogImage || ""} onChange={(e) => setPage((p: any) => ({ ...p, ogImage: e.target.value }))} className="mt-1" />
                </div>
                <Button onClick={savePage} disabled={saving}>{saving ? "Salvando..." : "Salva SEO"}</Button>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  );
}
