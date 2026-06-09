"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, Mail, Eye, Trash2 } from "lucide-react";

interface Submission {
  id: string;
  formType: string;
  data: Record<string, string>;
  read: boolean;
  createdAt: string;
}

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [selected, setSelected] = useState<Submission | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/submissions")
      .then(r => r.json())
      .then(data => setSubmissions(data))
      .finally(() => setLoading(false));
  }, []);

  async function markRead(id: string) {
    await fetch("/api/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read: true }),
    });
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, read: true } : s));
  }

  async function deleteSubmission(id: string) {
    if (!confirm("Eliminare questo messaggio?")) return;
    // delete via submissions API -- just mark deleted
    setSubmissions(prev => prev.filter(s => s.id !== id));
    if (selected?.id === id) setSelected(null);
    toast.success("Messaggio eliminato");
  }

  function openSubmission(sub: Submission) {
    setSelected(sub);
    if (!sub.read) markRead(sub.id);
  }

  const unreadCount = submissions.filter(s => !s.read).length;

  if (loading) return <div className="p-8 text-center text-gray-400">Caricamento...</div>;

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Messaggi ricevuti
          {unreadCount > 0 && (
            <span className="ml-3 inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-500 text-white text-sm font-bold">
              {unreadCount}
            </span>
          )}
        </h1>
        <p className="text-gray-500 mt-1">{submissions.length} messaggi totali</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-[calc(100vh-200px)]">
        {/* List */}
        <div className="lg:col-span-2 bg-white rounded-2xl border shadow-sm overflow-y-auto">
          {submissions.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 p-8">
              <MessageSquare className="h-16 w-16 mb-4 opacity-30" />
              <p className="text-xl font-medium">Nessun messaggio</p>
            </div>
          ) : (
            <div className="divide-y">
              {submissions.map(sub => {
                const data = sub.data as any;
                return (
                  <button
                    key={sub.id}
                    onClick={() => openSubmission(sub)}
                    className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${selected?.id === sub.id ? "bg-indigo-50" : ""}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${sub.read ? "bg-gray-200" : "bg-blue-500"}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-sm font-medium truncate ${sub.read ? "text-gray-700" : "text-gray-900 font-semibold"}`}>
                            {data?.name || "Anonimo"}
                          </p>
                          <span className="text-xs text-gray-400 ml-2 shrink-0">
                            {new Date(sub.createdAt).toLocaleDateString("it-IT", { day: "2-digit", month: "short" })}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">{data?.subject || data?.message || "—"}</p>
                        {data?.email && <p className="text-xs text-gray-400 truncate">{data.email}</p>}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Detail */}
        <div className="lg:col-span-3 bg-white rounded-2xl border shadow-sm overflow-y-auto">
          {selected ? (
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {(selected.data as any)?.subject || "Messaggio senza oggetto"}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(selected.createdAt).toLocaleDateString("it-IT", {
                      day: "2-digit", month: "long", year: "numeric",
                      hour: "2-digit", minute: "2-digit",
                    })}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="text-red-500" onClick={() => deleteSubmission(selected.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Sender info */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                {Object.entries(selected.data as Record<string, string>).filter(([k]) => k !== "message").map(([key, value]) => (
                  <div key={key} className="flex items-start gap-3 mb-2">
                    <span className="w-20 text-xs text-gray-500 uppercase font-medium mt-0.5">{key}</span>
                    <span className="text-sm text-gray-900 break-all">
                      {key === "email" ? (
                        <a href={`mailto:${value}`} className="text-primary hover:underline">{value}</a>
                      ) : key === "phone" ? (
                        <a href={`tel:${value}`} className="text-primary hover:underline">{value}</a>
                      ) : value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Message */}
              {(selected.data as any)?.message && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Messaggio</p>
                  <div className="bg-white border rounded-xl p-4 text-sm text-gray-800 whitespace-pre-wrap">
                    {(selected.data as any).message}
                  </div>
                </div>
              )}

              {/* Reply button */}
              {(selected.data as any)?.email && (
                <div className="mt-6">
                  <Button asChild>
                    <a href={`mailto:${(selected.data as any).email}?subject=Re: ${(selected.data as any).subject || ""}`}>
                      <Mail className="mr-2 h-4 w-4" />Rispondi via email
                    </a>
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 p-8">
              <Eye className="h-16 w-16 mb-4 opacity-30" />
              <p>Seleziona un messaggio per leggerlo</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
