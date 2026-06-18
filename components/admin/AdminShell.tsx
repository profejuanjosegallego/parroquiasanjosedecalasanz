"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Flame,
  Church,
  BookOpen,
  HeartHandshake,
  Cross,
  Info,
  Globe,
  LogOut,
  Menu,
} from "lucide-react";

const NAV = [
  { href: "/admin", label: "Inicio", Icon: LayoutDashboard },
  { href: "/admin/intenciones", label: "Intenciones", Icon: Flame },
  { href: "/admin/misas", label: "Eucaristía", Icon: Church },
  { href: "/admin/talleres", label: "Talleres", Icon: BookOpen },
  { href: "/admin/iniciativas", label: "Iniciativas", Icon: HeartHandshake },
  { href: "/admin/sacramentos", label: "Sacramentos", Icon: Cross },
  { href: "/admin/informacion", label: "Información", Icon: Info },
];

export default function AdminShell({
  children,
  adminName,
}: {
  children: React.ReactNode;
  adminName: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-cream">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-coffee-700 text-champagne-100 transition-transform lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="border-b border-champagne-100/15 px-6 py-5">
            <p className="text-[0.6rem] uppercase tracking-[0.3em] text-gold-400">
              Panel parroquial
            </p>
            <p className="font-display text-lg text-champagne-50">
              San José de Calasanz
            </p>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition ${
                  isActive(item.href)
                    ? "bg-gold-500 text-white"
                    : "text-champagne-100/85 hover:bg-coffee-600"
                }`}
              >
                <item.Icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="space-y-2 border-t border-champagne-100/15 px-3 py-4">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-champagne-100/85 hover:bg-coffee-600"
            >
              <Globe className="h-4 w-4" /> Ver sitio público
            </Link>
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-champagne-100/85 hover:bg-coffee-600"
            >
              <LogOut className="h-4 w-4" /> Cerrar sesión
            </button>
          </div>
        </div>
      </aside>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-espresso/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Contenido */}
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-champagne-200 bg-champagne-50 px-5 py-3 lg:px-8">
          <button
            onClick={() => setOpen(true)}
            className="rounded-md border border-champagne-200 p-2 text-coffee-600 lg:hidden"
            aria-label="Abrir menú"
          >
            <Menu className="h-5 w-5" />
          </button>
          <p className="ml-auto text-sm text-coffee-500">
            Bienvenido, <span className="font-medium text-coffee-700">{adminName}</span>
          </p>
        </header>

        <main className="flex-1 px-5 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
