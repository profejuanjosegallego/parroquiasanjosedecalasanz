import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import IntentionForm from "@/components/IntentionForm";
import { getMassesGrouped } from "@/lib/data";

export const metadata: Metadata = {
  title: "Intenciones de Eucaristía",
  description:
    "Solicita una intención de Eucaristía en la Parroquia San José de Calasanz: por un difunto, en acción de gracias o por una intención especial.",
};

export default async function IntencionesPage() {
  const masses = await getMassesGrouped();
  const massOptions = masses.flatMap((d) =>
    d.times.map((t) => `${d.dayName} · ${t.label}`)
  );

  return (
    <>
      <section className="bg-coffee-700 py-16 text-center text-champagne-50">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading
            eyebrow="Ofrece una Eucaristía"
            title="Intenciones de Eucaristía"
            subtitle="Puedes solicitar que se celebre una Eucaristía por tus seres queridos, en acción de gracias o por cualquier intención. Completa el formulario y la parroquia te confirmará."
            light
          />
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-2xl px-5">
          <IntentionForm massOptions={massOptions} />
        </div>
      </section>
    </>
  );
}
