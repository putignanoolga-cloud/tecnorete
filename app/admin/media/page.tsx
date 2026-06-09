"use client";
import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Upload, Image as ImageIcon, Copy, Check } from "lucide-react";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  folder: string;
  alt?: string;
  width?: number;
  height?: number;
  createdAt: string;
}

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [selected, setSelected] = useState<MediaItem | null>(null);

  async function loadMedia() {
    const res = await fetch("/api/media");
    if (res.ok) setMedia(await res.json());
  }

  useEffect(() => { loadMedia(); }, []);

  const onDrop = useCallback(async (files: File[]) => {
    setUploading(true);
    for (const file of files) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "uploads");
      const res = await fetch("/api/media", { method: "POST", body: fd });
      if (res.ok) {
        const item = await res.json();
        setMedia(prev => [item, ...prev]);
        toast.success(`${file.name} caricato`);
      } else {
        toast.error(`Errore caricamento ${file.name}`);
      }
    }
    setUploading(false);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [], "video/*": [], "application/pdf": [] },
    multiple: true,
  });

  async function deleteMedia(id: string) {
    if (!confirm("Eliminare questo file?")) return;
    await fetch(`/api/media/${id}`, { method: "DELETE" });
    setMedia(prev => prev.filter(m => m.id !== id));
    if (selected?.id === id) setSelected(null);
    toast.success("File eliminato");
  }

  async function copyUrl(url: string) {
    await navigator.clipboard.writeText(window.location.origin + url);
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
    toast.success("URL copiato!");
  }

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Media Library</h1>
        <p className="text-gray-500 mt-1">{media.length} file totali</p>
      </div>

      {/* Drop zone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-colors mb-8 ${isDragActive ? "border-primary bg-primary/5" : "border-gray-200 hover:border-primary/50"}`}
      >
        <input {...getInputProps()} />
        <Upload className="h-10 w-10 mx-auto mb-3 text-gray-300" />
        <p className="font-medium text-gray-600">
          {uploading ? "Caricamento in corso..." : isDragActive ? "Rilascia i file qui" : "Trascina i file o clicca per caricare"}
        </p>
        <p className="text-sm text-gray-400 mt-1">Immagini, video, PDF — max 10MB</p>
      </div>

      {/* Grid */}
      {media.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <ImageIcon className="h-16 w-16 mx-auto mb-4 opacity-30" />
          <p className="text-xl font-medium">Nessun file caricato</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {media.map((item) => (
            <div
              key={item.id}
              className={`group relative rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${selected?.id === item.id ? "border-primary" : "border-transparent hover:border-gray-200"}`}
              onClick={() => setSelected(selected?.id === item.id ? null : item)}
            >
              <div className="aspect-square bg-gray-50">
                {item.mimeType.startsWith("image/") ? (
                  <Image src={item.url} alt={item.alt || item.originalName} fill className="object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl mb-1">📄</div>
                      <p className="text-xs text-gray-400 truncate px-2">{item.originalName}</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <button
                  onClick={(e) => { e.stopPropagation(); copyUrl(item.url); }}
                  className="p-2 bg-white rounded-full text-gray-700 hover:bg-primary hover:text-white transition-colors"
                  title="Copia URL"
                >
                  {copied === item.url ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); deleteMedia(item.id); }}
                  className="p-2 bg-white rounded-full text-gray-700 hover:bg-red-500 hover:text-white transition-colors"
                  title="Elimina"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Details panel */}
      {selected && (
        <div className="fixed right-0 top-0 h-full w-72 bg-white border-l shadow-xl p-5 overflow-y-auto z-40">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Dettagli file</h3>
            <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-700">✕</button>
          </div>
          {selected.mimeType.startsWith("image/") && (
            <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-50 mb-4">
              <Image src={selected.url} alt={selected.alt || selected.originalName} fill className="object-contain" />
            </div>
          )}
          <div className="space-y-2 text-sm">
            <p className="font-medium text-gray-900 break-all">{selected.originalName}</p>
            <p className="text-gray-500">{formatBytes(selected.size)}</p>
            {selected.width && <p className="text-gray-500">{selected.width} × {selected.height} px</p>}
            <p className="text-gray-500">{selected.mimeType}</p>
          </div>
          <div className="mt-4">
            <Button className="w-full" size="sm" onClick={() => copyUrl(selected.url)}>
              <Copy className="mr-2 h-4 w-4" />Copia URL
            </Button>
          </div>
          <div className="mt-2 p-2 bg-gray-50 rounded-lg">
            <code className="text-xs text-gray-600 break-all">{selected.url}</code>
          </div>
        </div>
      )}
    </div>
  );
}
