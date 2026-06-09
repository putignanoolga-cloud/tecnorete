"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Plus, Pencil, Trash2, Users } from "lucide-react";
import { getInitials } from "@/lib/utils";

interface User {
  id: string;
  email: string;
  name?: string;
  role: string;
  active: boolean;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "EDITOR", active: true });
  const [saving, setSaving] = useState(false);

  useEffect(() => { loadUsers(); }, []);

  async function loadUsers() {
    const res = await fetch("/api/users");
    if (res.ok) setUsers(await res.json());
  }

  function openNew() {
    setEditUser(null);
    setForm({ name: "", email: "", password: "", role: "EDITOR", active: true });
    setOpen(true);
  }

  function openEdit(user: User) {
    setEditUser(user);
    setForm({ name: user.name || "", email: user.email, password: "", role: user.role, active: user.active });
    setOpen(true);
  }

  async function handleSave() {
    setSaving(true);
    try {
      if (editUser) {
        const res = await fetch(`/api/users/${editUser.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error();
        toast.success("Utente aggiornato");
      } else {
        const res = await fetch("/api/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error();
        toast.success("Utente creato");
      }
      await loadUsers();
      setOpen(false);
    } catch {
      toast.error("Errore nel salvataggio");
    } finally {
      setSaving(false);
    }
  }

  async function deleteUser(id: string) {
    if (!confirm("Eliminare questo utente?")) return;
    await fetch(`/api/users/${id}`, { method: "DELETE" });
    setUsers(prev => prev.filter(u => u.id !== id));
    toast.success("Utente eliminato");
  }

  const roleColor: Record<string, any> = {
    SUPER_ADMIN: "default",
    ADMIN: "secondary",
    EDITOR: "outline",
  };

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Utenti</h1>
          <p className="text-gray-500 mt-1">{users.length} utenti totali</p>
        </div>
        <Button onClick={openNew}><Plus className="mr-2 h-4 w-4" />Nuovo utente</Button>
      </div>

      {users.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Users className="h-16 w-16 mx-auto mb-4 opacity-30" />
          <p>Nessun utente</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border shadow-sm divide-y">
          {users.map(user => (
            <div key={user.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center font-semibold text-indigo-700 text-sm">
                  {getInitials(user.name || user.email)}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{user.name || "—"}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={roleColor[user.role] || "outline"}>{user.role}</Badge>
                <Badge variant={user.active ? "success" : "secondary"}>
                  {user.active ? "Attivo" : "Disabilitato"}
                </Badge>
                <Button size="sm" variant="ghost" onClick={() => openEdit(user)}><Pencil className="h-4 w-4" /></Button>
                <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600" onClick={() => deleteUser(user.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editUser ? "Modifica utente" : "Nuovo utente"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Nome</Label>
              <Input value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))} className="mt-1" />
            </div>
            <div>
              <Label>Email *</Label>
              <Input value={form.email} onChange={(e) => setForm(p => ({ ...p, email: e.target.value }))} type="email" required className="mt-1" disabled={!!editUser} />
            </div>
            <div>
              <Label>{editUser ? "Nuova password (lascia vuoto per non cambiare)" : "Password *"}</Label>
              <Input value={form.password} onChange={(e) => setForm(p => ({ ...p, password: e.target.value }))} type="password" className="mt-1" />
            </div>
            <div>
              <Label>Ruolo</Label>
              <Select value={form.role} onValueChange={(v) => setForm(p => ({ ...p, role: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                  <SelectItem value="ADMIN">Admin</SelectItem>
                  <SelectItem value="EDITOR">Editor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={form.active} onCheckedChange={(v) => setForm(p => ({ ...p, active: v }))} id="active" />
              <Label htmlFor="active">Account attivo</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Annulla</Button>
            <Button onClick={handleSave} disabled={saving}>{saving ? "Salvando..." : "Salva"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
