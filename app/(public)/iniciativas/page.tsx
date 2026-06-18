import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import { getInitiatives } from "@/lib/data";

export const metadata: Metadata = {
  title: "Iniciativas",
  description:
    "Iniciativas pastorales, sociales y de evangelización de la Parroquia San José de Calasanz.",
};

export default async function IniciativasPage() {
  const initiatives = await getInitiatives();

  return (
    <>
      <section className="bg-coffee-700 py-16 text-center text-champagne-50">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading
            eyebrow="Al servicio de todos"
            title="Iniciativas"
            subtitle="Obras y proyectos con los que servimos a Dios y a nuestra comunidad."
            light
          />
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-6xl px-5">
          {initiatives.length === 0 ? (
            <p className="text-center text-coffee-500">
              Pronto compartiremos nuestras iniciativas.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {initiatives.map((it) => (
                <article
                  key={it._id}
                  className="overflow-hidden rounded-2xl border border-champagne-200 bg-champagne-50 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {it.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={it.imageUrl}
                      alt={it.title}
                      className="h-44 w-full object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h3 className="font-display text-xl text-coffee-700">{it.title}</h3>
                    <p className="mt-3 text-coffee-600">{it.description}</p>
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
