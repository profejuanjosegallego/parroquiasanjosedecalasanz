"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const data = Object.fromEntries(new FormData(e.currentTarget).entries());

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "No se pudo iniciar sesión.");

      const redirect = params.get("redirect") || "/admin";
      router.replace(redirect);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-coffee-700 px-5">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center text-champagne-50">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/60 text-gold-400">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
              <path d="M13.5 2h-3v6.5H4v3h6.5V22h3v-10.5H20v-3h-6.5V2z" />
            </svg>
          </div>
          <p className="text-[0.6rem] uppercase tracking-[0.3em] text-gold-400">
            Panel parroquial
          </p>
          <h1 className="font-display text-2xl">San José de Calasanz</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl bg-champagne-50 p-8 shadow-2xl"
        >
          <h2 className="font-display text-xl text-coffee-700">
            Iniciar sesión
          </h2>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-coffee-600">
              Correo electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="username"
              className="w-full rounded-lg border border-champagne-200 bg-cream px-4 py-2.5 text-coffee-700 outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-coffee-600">
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-champagne-200 bg-cream px-4 py-2.5 text-coffee-700 outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-coffee-600 px-6 py-3 font-medium text-champagne-50 transition hover:bg-coffee-700 disabled:opacity-60"
          >
            {loading ? "Ingresando…" : "Ingresar"}
          </button>

          <Link
            href="/"
            className="block text-center text-sm text-coffee-400 hover:text-coffee-600"
          >
            ← Volver al sitio
          </Link>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-coffee-700" />}>
      <LoginForm />
    </Suspense>
  );
}
