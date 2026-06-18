"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { INTENTION_TYPE_OPTIONS } from "@/lib/constants";

const inputCls =
  "w-full rounded-lg border border-champagne-200 bg-cream px-4 py-2.5 text-coffee-700 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30";
const labelCls = "mb-1.5 block text-sm font-medium text-coffee-600";

export default function IntentionForm({ massOptions }: { massOptions: string[] }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/intenciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "No se pudo enviar la solicitud.");
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Error desconocido.");
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-2xl border border-gold-400/50 bg-champagne-50 p-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-500 text-white">
          <Check className="h-8 w-8" strokeWidth={2.5} />
        </div>
        <h3 className="font-display text-2xl text-coffee-700">
          ¡Solicitud recibida!
        </h3>
        <p className="mt-2 text-coffee-500">
          Hemos recibido tu intención de Eucaristía. La parroquia la revisará y
          se pondrá en contacto contigo para confirmarla. Que Dios te bendiga.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-coffee-400 px-6 py-2 text-coffee-600 transition hover:bg-coffee-600 hover:text-champagne-50"
        >
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-champagne-200 bg-champagne-50 p-7 shadow-sm"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="requesterName">Tu nombre *</label>
          <input id="requesterName" name="requesterName" required className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="phone">Teléfono / WhatsApp *</label>
          <input id="phone" name="phone" required className={inputCls} />
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="email">Correo electrónico (opcional)</label>
        <input id="email" name="email" type="email" className={inputCls} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="type">Tipo de intención *</label>
          <select id="type" name="type" required defaultValue="" className={inputCls}>
            <option value="" disabled>Selecciona…</option>
            {INTENTION_TYPE_OPTIONS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="forWhom">¿Por quién / por qué? *</label>
          <input
            id="forWhom"
            name="forWhom"
            required
            placeholder="Ej. Por el eterno descanso de…"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="preferredDate">Fecha deseada *</label>
          <input id="preferredDate" name="preferredDate" type="date" required className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="preferredMass">Misa de preferencia (opcional)</label>
          <select id="preferredMass" name="preferredMass" defaultValue="" className={inputCls}>
            <option value="">Sin preferencia</option>
            {massOptions.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="message">Mensaje adicional (opcional)</label>
        <textarea id="message" name="message" rows={3} className={inputCls} />
      </div>

      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-coffee-600 px-6 py-3 font-medium text-champagne-50 transition hover:bg-coffee-700 disabled:opacity-60"
      >
        {status === "loading" ? "Enviando…" : "Enviar solicitud"}
      </button>
      <p className="text-center text-xs text-coffee-400">
        * Campos obligatorios. La confirmación final la realiza la parroquia.
      </p>
    </form>
  );
}
