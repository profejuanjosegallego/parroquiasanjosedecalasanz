"use client";

import { useEffect, useState } from "react";

type Info = Record<string, string>;

const inputCls =
  "w-full rounded-lg border border-champagne-200 bg-cream px-3 py-2.5 text-coffee-700 outline-none focus:border-gold-400";

const FIELDS: { key: string; label: string; type?: "text" | "textarea" }[] = [
  { key: "parishName", label: "Nombre de la parroquia" },
  { key: "tagline", label: "Frase / lema" },
  { key: "history", label: "Historia", type: "textarea" },
  { key: "mission", label: "Misión", type: "textarea" },
  { key: "address", label: "Dirección" },
  { key: "phone", label: "Teléfono" },
  { key: "whatsapp", label: "WhatsApp" },
  { key: "email", label: "Correo electrónico" },
  { key: "officeHours", label: "Horario de despacho" },
  { key: "parishPriest", label: "Párroco" },
  { key: "vicaria", label: "Vicaría" },
  { key: "arciprestazgo", label: "Arciprestazgo" },
  { key: "mapEmbedUrl", label: "URL del mapa (Google Maps embed)", type: "textarea" },
  { key: "facebookUrl", label: "Facebook (URL)" },
  { key: "instagramUrl", label: "Instagram (URL)" },
  { key: "youtubeUrl", label: "YouTube (URL)" },
];

export default function AdminInformacion() {
  const [info, setInfo] = useState<Info>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/informacion")
      .then((r) => r.json())
      .then((data) => {
        setInfo(data);
        setLoading(false);
      });
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    const res = await fetch("/api/admin/informacion", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(info),
    });
    if (res.ok) {
      setInfo(await res.json());
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
    setSaving(false);
  }

  if (loading) return <p className="text-coffee-400">Cargando…</p>;

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl text-coffee-700">Información general</h1>
      <p className="mt-1 text-coffee-500">
        Estos datos se muestran en todo el sitio público.
      </p>

      <form onSubmit={save} className="mt-6 space-y-5 rounded-2xl border border-champagne-200 bg-champagne-50 p-6">
        {FIELDS.map((f) => (
          <label key={f.key} className="block">
            <span className="mb-1 block text-sm font-medium text-coffee-600">{f.label}</span>
            {f.type === "textarea" ? (
              <textarea
                value={info[f.key] ?? ""}
                onChange={(e) => setInfo({ ...info, [f.key]: e.target.value })}
                rows={f.key === "history" || f.key === "mission" ? 4 : 2}
                className={inputCls}
              />
            ) : (
              <input
                value={info[f.key] ?? ""}
                onChange={(e) => setInfo({ ...info, [f.key]: e.target.value })}
                className={inputCls}
              />
            )}
          </label>
        ))}

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-coffee-600 px-7 py-2.5 font-medium text-champagne-50 hover:bg-coffee-700 disabled:opacity-60"
          >
            {saving ? "Guardando…" : "Guardar cambios"}
          </button>
          {saved && <span className="text-green-700">✓ Guardado correctamente</span>}
        </div>
      </form>
    </div>
  );
}
