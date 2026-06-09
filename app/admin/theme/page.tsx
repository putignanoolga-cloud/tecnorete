"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const FONTS = ["Inter", "Roboto", "Open Sans", "Montserrat", "Poppins", "Playfair Display", "Lato", "Raleway", "Nunito", "Source Sans Pro"];

export default function AdminThemePage() {
  const [general, setGeneral] = useState<any>({});
  const [theme, setTheme] = useState<any>({});
  const [contact, setContact] = useState<any>({});
  const [social, setSocial] = useState<any[]>([]);
  const [footer, setFooter] = useState<any>({});
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/site")
      .then(r => r.json())
      .then(data => {
        setGeneral(data.general || { name: "", tagline: "", logo: "", favicon: "" });
        setTheme(data.theme || { primaryColor: "#6366f1", secondaryColor: "#8b5cf6", accentColor: "#f59e0b", fontHeading: "Inter", fontBody: "Inter", buttonStyle: "rounded", headerStyle: "solid" });
        setContact(data.contact || { email: "", phone: "", address: "", hours: "", mapsEmbed: "" });
        setSocial(data.social || []);
        setFooter(data.footer || { description: "", copyright: "", columns: [] });
      });
  }, []);

  async function save(key: string, value: any) {
    setSaving(key);
    try {
      await fetch("/api/site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value }),
      });
      toast.success("Impostazioni salvate");
    } catch {
      toast.error("Errore nel salvataggio");
    } finally {
      setSaving(null);
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Tema & Impostazioni</h1>
        <p className="text-gray-500 mt-1">Personalizza l&apos;aspetto del tuo sito</p>
      </div>

      <Tabs defaultValue="general">
        <TabsList className="mb-6 flex-wrap">
          <TabsTrigger value="general">Generale</TabsTrigger>
          <TabsTrigger value="theme">Tema</TabsTrigger>
          <TabsTrigger value="contact">Contatti</TabsTrigger>
          <TabsTrigger value="social">Social</TabsTrigger>
          <TabsTrigger value="footer">Footer</TabsTrigger>
        </TabsList>

        {/* General */}
        <TabsContent value="general">
          <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
            <h2 className="font-semibold text-gray-900">Informazioni generali</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Nome sito</Label>
                <Input value={general.name || ""} onChange={(e) => setGeneral((p: any) => ({ ...p, name: e.target.value }))} className="mt-1" />
              </div>
              <div>
                <Label>Tagline</Label>
                <Input value={general.tagline || ""} onChange={(e) => setGeneral((p: any) => ({ ...p, tagline: e.target.value }))} className="mt-1" />
              </div>
              <div>
                <Label>URL Logo</Label>
                <Input value={general.logo || ""} onChange={(e) => setGeneral((p: any) => ({ ...p, logo: e.target.value }))} className="mt-1" placeholder="https://... o /uploads/..." />
              </div>
              <div>
                <Label>URL Favicon</Label>
                <Input value={general.favicon || ""} onChange={(e) => setGeneral((p: any) => ({ ...p, favicon: e.target.value }))} className="mt-1" placeholder="/favicon.ico" />
              </div>
            </div>
            <Button onClick={() => save("general", general)} disabled={saving === "general"}>
              {saving === "general" ? "Salvando..." : "Salva generale"}
            </Button>
          </div>
        </TabsContent>

        {/* Theme */}
        <TabsContent value="theme">
          <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-5">
            <h2 className="font-semibold text-gray-900">Colori e tipografia</h2>
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Colori</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { key: "primaryColor", label: "Colore primario" },
                  { key: "secondaryColor", label: "Colore secondario" },
                  { key: "accentColor", label: "Colore accent" },
                ].map(({ key, label }) => (
                  <div key={key}>
                    <Label className="text-xs">{label}</Label>
                    <div className="flex gap-2 mt-1">
                      <input
                        type="color"
                        value={theme[key] || "#6366f1"}
                        onChange={(e) => setTheme((p: any) => ({ ...p, [key]: e.target.value }))}
                        className="h-10 w-14 rounded-lg border cursor-pointer"
                      />
                      <Input
                        value={theme[key] || ""}
                        onChange={(e) => setTheme((p: any) => ({ ...p, [key]: e.target.value }))}
                        className="font-mono text-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Font</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Font titoli</Label>
                  <Select value={theme.fontHeading || "Inter"} onValueChange={(v) => setTheme((p: any) => ({ ...p, fontHeading: v }))}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>{FONTS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Font corpo</Label>
                  <Select value={theme.fontBody || "Inter"} onValueChange={(v) => setTheme((p: any) => ({ ...p, fontBody: v }))}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>{FONTS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Stile bottoni</Label>
                <Select value={theme.buttonStyle || "rounded"} onValueChange={(v) => setTheme((p: any) => ({ ...p, buttonStyle: v }))}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rounded">Arrotondato</SelectItem>
                    <SelectItem value="square">Quadrato</SelectItem>
                    <SelectItem value="pill">Pillola</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Stile header</Label>
                <Select value={theme.headerStyle || "solid"} onValueChange={(v) => setTheme((p: any) => ({ ...p, headerStyle: v }))}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="solid">Solido</SelectItem>
                    <SelectItem value="transparent">Trasparente</SelectItem>
                    <SelectItem value="blur">Blur</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-gray-100 bg-gray-50">
              <p className="text-xs font-medium text-gray-500 mb-2">ANTEPRIMA COLORE PRIMARIO</p>
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: theme.primaryColor }} />
                <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: theme.secondaryColor }} />
                <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: theme.accentColor }} />
                <button className="px-4 py-2 rounded-lg text-white text-sm font-medium" style={{ backgroundColor: theme.primaryColor }}>
                  Bottone primario
                </button>
              </div>
            </div>

            <Button onClick={() => save("theme", theme)} disabled={saving === "theme"}>
              {saving === "theme" ? "Salvando..." : "Salva tema"}
            </Button>
          </div>
        </TabsContent>

        {/* Contact */}
        <TabsContent value="contact">
          <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
            <h2 className="font-semibold text-gray-900">Informazioni di contatto</h2>
            {[
              { key: "email", label: "Email", placeholder: "info@example.com" },
              { key: "phone", label: "Telefono", placeholder: "+39 000 000 0000" },
              { key: "address", label: "Indirizzo", placeholder: "Via Roma 1, 00100 Roma RM" },
              { key: "hours", label: "Orari", placeholder: "Lun-Ven 9:00-18:00" },
              { key: "mapsEmbed", label: "Google Maps Embed URL", placeholder: "https://maps.google.com/maps?..." },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <Label>{label}</Label>
                <Input value={contact[key] || ""} onChange={(e) => setContact((p: any) => ({ ...p, [key]: e.target.value }))} className="mt-1" placeholder={placeholder} />
              </div>
            ))}
            <Button onClick={() => save("contact", contact)} disabled={saving === "contact"}>
              {saving === "contact" ? "Salvando..." : "Salva contatti"}
            </Button>
          </div>
        </TabsContent>

        {/* Social */}
        <TabsContent value="social">
          <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
            <h2 className="font-semibold text-gray-900">Link social</h2>
            {social.map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-24 text-sm font-medium text-gray-700 capitalize">{s.platform}</span>
                <Input
                  value={s.url}
                  onChange={(e) => setSocial(prev => prev.map((item, j) => j === i ? { ...item, url: e.target.value } : item))}
                  placeholder={`URL ${s.platform}`}
                />
              </div>
            ))}
            <Button onClick={() => save("social", social)} disabled={saving === "social"}>
              {saving === "social" ? "Salvando..." : "Salva social"}
            </Button>
          </div>
        </TabsContent>

        {/* Footer */}
        <TabsContent value="footer">
          <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
            <h2 className="font-semibold text-gray-900">Contenuto footer</h2>
            <div>
              <Label>Descrizione breve</Label>
              <Input value={footer.description || ""} onChange={(e) => setFooter((p: any) => ({ ...p, description: e.target.value }))} className="mt-1" />
            </div>
            <div>
              <Label>Copyright</Label>
              <Input value={footer.copyright || ""} onChange={(e) => setFooter((p: any) => ({ ...p, copyright: e.target.value }))} className="mt-1" placeholder="© 2025 Azienda. Tutti i diritti riservati." />
            </div>
            <Button onClick={() => save("footer", footer)} disabled={saving === "footer"}>
              {saving === "footer" ? "Salvando..." : "Salva footer"}
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
