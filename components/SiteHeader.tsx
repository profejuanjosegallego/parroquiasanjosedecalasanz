"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Cross, Menu, X } from "lucide-react";

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/informacion", label: "Información" },
  { href: "/misas", label: "Eucaristía" },
  { href: "/sacramentos", label: "Sacramentos" },
  { href: "/talleres", label: "Talleres" },
  { href: "/iniciativas", label: "Iniciativas" },
  { href: "/contacto", label: "Contacto" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-gold-400/30 bg-cream/90 backdrop-blur supports-[backdrop-filter]:bg-cream/75">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/60 bg-champagne-50 text-gold-600 shadow-sm transition group-hover:bg-gold-500 group-hover:text-white">
            <Cross className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.6rem] font-medium uppercase tracking-[0.32em] text-coffee-400">
              Parroquia
            </span>
            <span className="font-display text-lg font-semibold text-coffee-700 sm:text-xl">
              San José de Calasanz
            </span>
          </span>
        </Link>

        {/* Navegación escritorio */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link text-sm font-medium tracking-wide ${
                isActive(item.href)
                  ? "text-gold-600"
                  : "text-coffee-600 hover:text-gold-600"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/intenciones"
            className="rounded-full bg-coffee-600 px-4 py-2 text-sm font-medium tracking-wide text-champagne-50 shadow-sm transition hover:bg-coffee-700"
          >
            Intenciones
          </Link>
        </nav>

        {/* Botón menú móvil */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-gold-400/40 text-coffee-600 lg:hidden"
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menú móvil */}
      {open && (
        <nav className="border-t border-gold-400/20 bg-cream px-5 pb-5 pt-2 lg:hidden">
          <div className="flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`border-b border-champagne-100 py-3 text-base font-medium ${
                  isActive(item.href) ? "text-gold-600" : "text-coffee-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/intenciones"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-coffee-600 px-4 py-3 text-center font-medium text-champagne-50"
            >
              Intenciones de Eucaristía
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
