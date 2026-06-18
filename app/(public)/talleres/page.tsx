import type { Metadata } from "next";
import { Clock, MapPin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { getWorkshops } from "@/lib/data";

export const metadata: Metadata = {
  title: "Talleres y grupos",
  description:
    "Talleres, catequesis y grupos parroquiales de la Parroquia San José de Calasanz.",
};

export default async function TalleresPage() {
  const workshops = await getWorkshops();

  return (
    <>
      <section className="bg-coffee-700 py-16 text-center text-champagne-50">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading
            eyebrow="Formación en la fe"
            title="Talleres y grupos"
            subtitle="Espacios para crecer en la fe, servir y construir comunidad."
            light
          />
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-6xl px-5">
          {workshops.length === 0 ? (
            <p className="text-center text-coffee-500">
              Pronto publicaremos nuestros talleres y grupos.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {workshops.map((w) => (
                <article
                  key={w._id}
                  className="overflow-hidden rounded-2xl border border-champagne-200 bg-champagne-50 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {w.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={w.imageUrl}
                      alt={w.title}
                      className="h-44 w-full object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-coffee-700">{w.title}</h3>
                    {w.schedule && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-gold-600">
                        <Clock className="h-4 w-4" /> {w.schedule}
                      </p>
                    )}
                    {w.location && (
                      <p className="flex items-center gap-1.5 text-sm text-coffee-400">
                        <MapPin className="h-4 w-4" /> {w.location}
                      </p>
                    )}
                    <p className="mt-3 text-coffee-500">{w.description}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
