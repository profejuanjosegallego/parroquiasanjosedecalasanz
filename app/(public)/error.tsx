"use client";

import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";

export default function PublicError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-cream px-5 py-20">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">
          Algo salió mal
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-coffee-700">
          No pudimos cargar esta página
        </h1>
        <p className="mt-3 text-coffee-500">
          Es posible que haya un problema temporal de conexión. Por favor,
          inténtalo de nuevo en unos segundos.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-coffee-600 px-6 py-3 font-medium text-champagne-50 transition hover:bg-coffee-700"
          >
            <RefreshCw className="h-4 w-4" /> Reintentar
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-champagne-200 px-6 py-3 font-medium text-coffee-600 transition hover:bg-champagne-100"
          >
            <Home className="h-4 w-4" /> Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
