import Link from "next/link";
import {
  Flame,
  Church,
  BookOpen,
  HeartHandshake,
  Cross,
  Info,
  Bell,
  type LucideProps,
} from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import Mass from "@/lib/models/Mass";
import Workshop from "@/lib/models/Workshop";
import Initiative from "@/lib/models/Initiative";
import Sacrament from "@/lib/models/Sacrament";
import MassIntention from "@/lib/models/MassIntention";

export default async function AdminDashboard() {
  await connectDB();
  const [pending, totalIntentions, masses, workshops, initiatives, sacraments] =
    await Promise.all([
      MassIntention.countDocuments({ status: "pendiente" }),
      MassIntention.countDocuments(),
      Mass.countDocuments(),
      Workshop.countDocuments(),
      Initiative.countDocuments(),
      Sacrament.countDocuments(),
    ]);

  const cards: {
    href: string;
    label: string;
    value: number | string;
    hint?: string;
    Icon: React.ComponentType<LucideProps>;
    highlight?: boolean;
  }[] = [
    { href: "/admin/intenciones", label: "Intenciones de Eucaristía", value: totalIntentions, hint: `${pending} pendiente(s)`, Icon: Flame, highlight: pending > 0 },
    { href: "/admin/misas", label: "Eucaristías programadas", value: masses, Icon: Church },
    { href: "/admin/talleres", label: "Talleres y grupos", value: workshops, Icon: BookOpen },
    { href: "/admin/iniciativas", label: "Iniciativas", value: initiatives, Icon: HeartHandshake },
    { href: "/admin/sacramentos", label: "Sacramentos", value: sacraments, Icon: Cross },
    { href: "/admin/informacion", label: "Información general", value: "Editar", Icon: Info },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl text-coffee-700">Panel de administración</h1>
      <p className="mt-1 text-coffee-500">
        Gestiona el contenido de la parroquia desde aquí.
      </p>

      {pending > 0 && (
        <Link
          href="/admin/intenciones"
          className="mt-6 flex items-center gap-3 rounded-xl border border-gold-400 bg-gold-500/15 px-5 py-4 text-coffee-700 transition hover:bg-gold-500/25"
        >
          <Bell className="h-6 w-6 shrink-0 text-gold-600" />
          <span>
            Tienes <strong>{pending}</strong> solicitud(es) de intención de misa
            pendiente(s) por revisar.
          </span>
        </Link>
      )}

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className={`rounded-2xl border bg-champagne-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
              c.highlight ? "border-gold-400" : "border-champagne-200"
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500/15 text-gold-600">
                <c.Icon className="h-5 w-5" />
              </span>
              <span className="font-display text-3xl font-semibold text-coffee-700">
                {c.value}
              </span>
            </div>
            <p className="mt-4 font-medium text-coffee-700">{c.label}</p>
            {c.hint && (
              <p className="text-sm text-gold-600">{c.hint}</p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
