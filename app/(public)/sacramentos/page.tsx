import type { Metadata } from "next";
import { Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SacramentIcon from "@/components/SacramentIcon";
import { getSacraments } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sacramentos",
  description:
    "Requisitos para recibir los sacramentos en la Parroquia San José de Calasanz.",
};

export default async function SacramentosPage() {
  const sacraments = await getSacraments();

  return (
    <>
      <section className="bg-coffee-700 bg-texture py-16 text-center text-champagne-50">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading
            eyebrow="Vida sacramental"
            title="Sacramentos"
            subtitle="Los sacramentos son signos eficaces de la gracia de Dios. Aquí encuentras los requisitos para recibirlos."
            light
          />
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-5xl space-y-8 px-5">
          {sacraments.map((s) => (
            <article
              key={s._id}
              id={s.slug}
              className="grid scroll-mt-24 gap-6 rounded-2xl border border-champagne-200 bg-champagne-50 p-8 shadow-sm sm:grid-cols-[auto_1fr]"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-600">
                <SacramentIcon slug={s.slug} className="h-8 w-8" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-coffee-700">
                  {s.name}
                </h3>
                <p className="mt-2 text-lg text-coffee-500">{s.summary}</p>

                {s.requirements.length > 0 && (
                  <>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                      Requisitos
                    </p>
                    <ul className="mt-3 space-y-2 text-coffee-500">
                      {s.requirements.map((r, i) => (
                        <li key={i} className="flex gap-2.5">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-gold-500" strokeWidth={2.5} />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {s.contactNote && (
                  <p className="mt-5 rounded-xl bg-cream p-4 text-sm text-coffee-500">
                    {s.contactNote}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
