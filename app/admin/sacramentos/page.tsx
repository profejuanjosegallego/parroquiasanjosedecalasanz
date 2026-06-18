"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import SacramentIcon from "@/components/SacramentIcon";

interface Sacrament {
  _id: string;
  name: string;
  slug: string;
  icon?: string;
  summary: string;
  requirements: string[];
  contactNote?: string;
  order: number;
}

const empty = {
  name: "",
  icon: "",
  summary: "",
  requirements: "",
  contactNote: "",
  order: 0,
};

const inputCls =
  "w-full rounded-lg border border-champagne-200 bg-cream px-3 py-2.5 text-coffee-700 outline-none focus:border-gold-400";

export default function AdminSacramentos() {
  const [items, setItems] = useState<Sacrament[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ ...empty });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/sacramentos");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, []);

  function edit(s: Sacrament) {
    setEditingId(s._id);
    setForm({
      name: s.name,
      icon: s.icon ?? "",
      summary: s.summary,
      requirements: s.requirements.join("\n"),
      contactNote: s.contactNote ?? "",
      order: s.order,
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
      ? `/api/admin/sacramentos/${editingId}`
      : "/api/admin/sacramentos";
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
    if (!confirm("¿Eliminar este sacramento?")) return;
    const res = await fetch(`/api/admin/sacramentos/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((s) => s._id !== id));
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-coffee-700">Sacramentos</h1>
      <p className="mt-1 text-coffee-500">Administra la información y requisitos de los sacramentos.</p>

      <form onSubmit={save} className="mt-6 space-y-4 rounded-2xl border border-champagne-200 bg-champagne-50 p-6">
        <p className="font-display text-lg text-coffee-700">
          {editingId ? "Editar sacramento" : "Nuevo sacramento"}
        </p>
        <input
          placeholder="Nombre *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          className={inputCls}
        />
        <p className="-mt-1 text-xs text-coffee-400">
          El ícono se asigna automáticamente según el sacramento.
        </p>
        <textarea
          placeholder="Descripción breve *"
          value={form.summary}
          onChange={(e) => setForm({ ...form, summary: e.target.value })}
          required
          rows={2}
          className={inputCls}
        />
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-coffee-600">
            Requisitos (uno por línea)
          </span>
          <textarea
            value={form.requirements}
            onChange={(e) => setForm({ ...form, requirements: e.target.value })}
            rows={4}
            className={inputCls}
          />
        </label>
        <input
          placeholder="Nota de contacto (opcional)"
          value={form.contactNote}
          onChange={(e) => setForm({ ...form, contactNote: e.target.value })}
          className={inputCls}
        />
        <div className="flex flex-wrap items-center gap-5">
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
        <div className="mt-8 space-y-4">
          {items.map((s) => (
            <div key={s._id} className="rounded-2xl border border-champagne-200 bg-champagne-50 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/15 text-gold-600">
                    <SacramentIcon slug={s.slug} className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-coffee-700">{s.name}</h3>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => edit(s)} className="inline-flex items-center gap-1.5 rounded-full border border-champagne-200 px-4 py-1.5 text-sm text-coffee-600 hover:bg-champagne-100">
                    <Pencil className="h-3.5 w-3.5" /> Editar
                  </button>
                  <button onClick={() => remove(s._id)} className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm text-coffee-400 hover:text-red-600">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <p className="mt-2 text-coffee-600">{s.summary}</p>
              {s.requirements.length > 0 && (
                <ul className="mt-2 list-inside list-disc text-sm text-coffee-500">
                  {s.requirements.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
