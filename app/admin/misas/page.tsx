"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { DAY_NAMES } from "@/lib/constants";
import { formatTime } from "@/lib/format";

interface Mass {
  _id: string;
  dayIndex: number;
  time: string;
  note?: string;
}

export default function AdminMisas() {
  const [items, setItems] = useState<Mass[]>([]);
  const [loading, setLoading] = useState(true);
  const [dayIndex, setDayIndex] = useState("0");
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/misas");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!time) return;
    setSaving(true);
    const res = await fetch("/api/admin/misas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dayIndex: Number(dayIndex), time, note }),
    });
    if (res.ok) {
      setTime("");
      setNote("");
      await load();
    }
    setSaving(false);
  }

  async function remove(id: string) {
    if (!confirm("¿Eliminar esta misa?")) return;
    const res = await fetch(`/api/admin/misas/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((m) => m._id !== id));
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-coffee-700">Programación de misas</h1>
      <p className="mt-1 text-coffee-500">Agrega o elimina los horarios de misa.</p>

      <form
        onSubmit={add}
        className="mt-6 grid gap-4 rounded-2xl border border-champagne-200 bg-champagne-50 p-6 sm:grid-cols-[1fr_auto_1fr_auto] sm:items-end"
      >
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-coffee-600">Día</span>
          <select
            value={dayIndex}
            onChange={(e) => setDayIndex(e.target.value)}
            className="w-full rounded-lg border border-champagne-200 bg-cream px-3 py-2.5 text-coffee-700"
          >
            {DAY_NAMES.map((d, i) => (
              <option key={i} value={i}>{d}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-coffee-600">Hora</span>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
            className="rounded-lg border border-champagne-200 bg-cream px-3 py-2.5 text-coffee-700"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-coffee-600">Nota (opcional)</span>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ej. Misa de niños"
            className="w-full rounded-lg border border-champagne-200 bg-cream px-3 py-2.5 text-coffee-700"
          />
        </label>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-coffee-600 px-6 py-2.5 font-medium text-champagne-50 transition hover:bg-coffee-700 disabled:opacity-60"
        >
          <Plus className="h-4 w-4" /> Agregar
        </button>
      </form>

      {loading ? (
        <p className="mt-10 text-coffee-400">Cargando…</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DAY_NAMES.map((day, i) => {
            const dayMasses = items.filter((m) => m.dayIndex === i);
            if (dayMasses.length === 0) return null;
            return (
              <div key={i} className="rounded-2xl border border-champagne-200 bg-champagne-50 p-5">
                <h3 className="font-display text-lg text-coffee-700">{day}</h3>
                <ul className="mt-3 space-y-2">
                  {dayMasses.map((m) => (
                    <li
                      key={m._id}
                      className="flex items-center justify-between rounded-lg bg-cream px-3 py-2 text-coffee-600"
                    >
                      <span>
                        {formatTime(m.time)}
                        {m.note && (
                          <span className="block text-xs text-coffee-400">{m.note}</span>
                        )}
                      </span>
                      <button
                        onClick={() => remove(m._id)}
                        className="text-coffee-400 transition hover:text-red-600"
                        aria-label="Eliminar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
