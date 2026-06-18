import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Phone, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { getMassesGrouped, getSiteInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Horario de Eucaristías",
  description:
    "Horario de la celebración de la Eucaristía en la Parroquia San José de Calasanz, Medellín.",
};

export default async function MisasPage() {
  const [masses, info] = await Promise.all([getMassesGrouped(), getSiteInfo()]);

  return (
    <>
      <section className="bg-coffee-700 bg-texture py-16 text-center text-champagne-50">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading
            eyebrow="Celebraciones"
            title="Horario de Eucaristías"
            subtitle="«Donde están dos o tres reunidos en mi nombre, allí estoy yo en medio de ellos.» (Mt 18,20)"
            light
          />
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {masses.map((day) => (
              <div
                key={day.dayIndex}
                className="rounded-2xl border border-champagne-200 bg-champagne-50 p-6 shadow-sm"
              >
                <h3 className="font-display text-xl font-semibold text-coffee-700">
                  {day.dayName}
                </h3>
                <div className="my-3 h-px w-10 bg-gold-400/60" />
                <ul className="space-y-2.5 text-coffee-500">
                  {day.times.map((t, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gold-500" />
                      <span>{t.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 rounded-2xl border border-champagne-200 bg-champagne-50 p-8 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-xl font-semibold text-coffee-700">
                Despacho parroquial
              </h4>
              <p className="mt-2 text-coffee-500">{info.officeHours}</p>
              <p className="mt-1 flex items-center gap-2 text-coffee-500">
                <Phone className="h-4 w-4 text-gold-500" /> {info.phone}
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-coffee-500">
                El sacramento de la Reconciliación está disponible antes de cada
                celebración.
              </p>
              <Link
                href="/intenciones"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-coffee-600 px-6 py-2.5 font-medium text-champagne-50 transition hover:bg-coffee-700"
              >
                Solicitar intención <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
