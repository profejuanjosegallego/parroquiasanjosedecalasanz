"use client";

import { useEffect, useState } from "react";
import { User, Phone, Mail, MessageSquare, Check, X, RotateCcw, Trash2 } from "lucide-react";
import { formatDate, formatDateShort } from "@/lib/format";

interface Intention {
  _id: string;
  requesterName: string;
  phone: string;
  email?: string;
  type: string;
  forWhom: string;
  preferredDate: string;
  preferredMass?: string;
  message?: string;
  status: "pendiente" | "aprobada" | "rechazada";
  createdAt: string;
}

const STATUS_STYLES: Record<string, string> = {
  pendiente: "bg-gold-500/20 text-gold-600",
  aprobada: "bg-green-100 text-green-700",
  rechazada: "bg-red-100 text-red-700",
};

export default function AdminIntenciones() {
  const [items, setItems] = useState<Intention[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("todas");

  async function load() {
    setLoading(true);
    const res = await fetch("/api/intenciones");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/intenciones/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setItems((prev) => prev.map((i) => (i._id === id ? updated : i)));
    }
  }

  async function remove(id: string) {
    if (!confirm("¿Eliminar esta solicitud de forma permanente?")) return;
    const res = await fetch(`/api/admin/intenciones/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((i) => i._id !== id));
  }

  const filtered =
    filter === "todas" ? items : items.filter((i) => i.status === filter);

  return (
    <div>
      <h1 className="font-display text-3xl text-coffee-700">Intenciones de misa</h1>
      <p className="mt-1 text-coffee-500">
        Revisa y confirma las solicitudes enviadas por los feligreses.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {["todas", "pendiente", "aprobada", "rechazada"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-sm capitalize transition ${
              filter === f
                ? "bg-coffee-600 text-champagne-50"
                : "border border-champagne-200 text-coffee-600 hover:bg-champagne-100"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="mt-10 text-coffee-400">Cargando…</p>
      ) : filtered.length === 0 ? (
        <p className="mt-10 text-coffee-400">No hay solicitudes en esta categoría.</p>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((i) => (
            <div
              key={i._id}
              className="rounded-2xl border border-champagne-200 bg-champagne-50 p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${STATUS_STYLES[i.status]}`}>
                    {i.status}
                  </span>
                  <h3 className="mt-2 font-display text-xl text-coffee-700">
                    {i.type}
                  </h3>
                  <p className="text-coffee-600">{i.forWhom}</p>
                </div>
                <div className="text-right text-sm text-coffee-500">
                  <p>Fecha deseada:</p>
                  <p className="font-medium text-coffee-700">
                    {formatDate(i.preferredDate)}
                  </p>
                  {i.preferredMass && <p className="text-gold-600">{i.preferredMass}</p>}
                </div>
              </div>

              <div className="mt-4 grid gap-2 border-t border-champagne-200 pt-4 text-sm text-coffee-600 sm:grid-cols-2">
                <p className="flex items-center gap-2"><User className="h-4 w-4 text-gold-500" /> {i.requesterName}</p>
                <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold-500" /> {i.phone}</p>
                {i.email && <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold-500" /> {i.email}</p>}
                <p className="text-coffee-400">
                  Solicitado el {formatDateShort(i.createdAt)}
                </p>
                {i.message && (
                  <p className="flex items-start gap-2 sm:col-span-2 rounded-lg bg-cream p-3">
                    <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" /> {i.message}
                  </p>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {i.status !== "aprobada" && (
                  <button
                    onClick={() => updateStatus(i._id, "aprobada")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-green-600 px-4 py-1.5 text-sm text-white transition hover:bg-green-700"
                  >
                    <Check className="h-4 w-4" /> Aprobar
                  </button>
                )}
                {i.status !== "rechazada" && (
                  <button
                    onClick={() => updateStatus(i._id, "rechazada")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-red-300 px-4 py-1.5 text-sm text-red-600 transition hover:bg-red-50"
                  >
                    <X className="h-4 w-4" /> Rechazar
                  </button>
                )}
                {i.status !== "pendiente" && (
                  <button
                    onClick={() => updateStatus(i._id, "pendiente")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-champagne-200 px-4 py-1.5 text-sm text-coffee-500 transition hover:bg-champagne-100"
                  >
                    <RotateCcw className="h-4 w-4" /> Marcar pendiente
                  </button>
                )}
                <button
                  onClick={() => remove(i._id)}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm text-coffee-400 transition hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" /> Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
