"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

interface Initiative {
  _id: string;
  title: string;
  description: string;
  imageUrl?: string;
  active: boolean;
  order: number;
}

const empty = { title: "", description: "", imageUrl: "", active: true, order: 0 };

const inputCls =
  "w-full rounded-lg border border-champagne-200 bg-cream px-3 py-2.5 text-coffee-700 outline-none focus:border-gold-400";

export default function AdminIniciativas() {
  const [items, setItems] = useState<Initiative[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ ...empty });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/iniciativas");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, []);

  function edit(it: Initiative) {
    setEditingId(it._id);
    setForm({
      title: it.title,
      description: it.description,
      imageUrl: it.imageUrl ?? "",
      active: it.active,
      order: it.order,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() {
    setEditingId(null);
    setForm({ ...empty });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const url = editingId
      ? `/api/admin/iniciativas/${editingId}`
      : "/api/admin/iniciativas";
    const res = await fetch(url, {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      reset();
      await load();
    }
    setSaving(false);
  }

  async function remove(id: string) {
    if (!confirm("¿Eliminar esta iniciativa?")) return;
    const res = await fetch(`/api/admin/iniciativas/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((i) => i._id !== id));
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-coffee-700">Iniciativas</h1>
      <p className="mt-1 text-coffee-500">Crea y administra las iniciativas parroquiales.</p>

      <form onSubmit={save} className="mt-6 space-y-4 rounded-2xl border border-champagne-200 bg-champagne-50 p-6">
        <p className="font-display text-lg text-coffee-700">
          {editingId ? "Editar iniciativa" : "Nueva iniciativa"}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            placeholder="Título *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            className={inputCls}
          />
          <input
            placeholder="URL de imagen (opcional)"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            className={inputCls}
          />
        </div>
        <textarea
          placeholder="Descripción *"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
          rows={3}
          className={inputCls}
        />
        <div className="flex flex-wrap items-center gap-5">
          <label className="flex items-center gap-2 text-coffee-600">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
            />
            Visible en el sitio
          </label>
          <label className="flex items-center gap-2 text-coffee-600">
            Orden:
            <input
              type="number"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
              className="w-20 rounded-lg border border-champagne-200 bg-cream px-2 py-1"
            />
          </label>
          <div className="ml-auto flex gap-2">
            {editingId && (
              <button type="button" onClick={reset} className="rounded-full border border-champagne-200 px-5 py-2 text-coffee-500">
                Cancelar
              </button>
            )}
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-coffee-600 px-6 py-2 font-medium text-champagne-50 hover:bg-coffee-700 disabled:opacity-60"
            >
              {editingId ? "Guardar cambios" : "+ Crear"}
            </button>
          </div>
        </div>
      </form>

      {loading ? (
        <p className="mt-10 text-coffee-400">Cargando…</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {items.map((it) => (
            <div key={it._id} className="rounded-2xl border border-champagne-200 bg-champagne-50 p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-xl text-coffee-700">{it.title}</h3>
                {!it.active && (
                  <span className="rounded-full bg-coffee-100 px-2 py-0.5 text-xs text-coffee-500">
                    Oculto
                  </span>
                )}
              </div>
              <p className="mt-2 text-coffee-600">{it.description}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => edit(it)} className="inline-flex items-center gap-1.5 rounded-full border border-champagne-200 px-4 py-1.5 text-sm text-coffee-600 hover:bg-champagne-100">
                  <Pencil className="h-3.5 w-3.5" /> Editar
                </button>
                <button onClick={() => remove(it._id)} className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm text-coffee-400 hover:text-red-600">
                  <Trash2 className="h-3.5 w-3.5" /> Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
