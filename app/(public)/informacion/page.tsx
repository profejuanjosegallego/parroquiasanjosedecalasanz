import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { getSiteInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Información general",
  description:
    "Historia, misión y datos de la Parroquia San José de Calasanz, confiada a los Padres Escolapios en Medellín.",
};

export default async function InformacionPage() {
  const info = await getSiteInfo();

  const datos = [
    { label: "Párroco", value: info.parishPriest },
    { label: "Vicaría", value: info.vicaria },
    { label: "Arciprestazgo", value: info.arciprestazgo },
    { label: "Comunidad", value: "Padres Escolapios (Escuelas Pías)" },
  ];

  return (
    <>
      <section className="bg-coffee-700 py-16 text-center text-champagne-50">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading
            eyebrow="Quiénes somos"
            title="Información general"
            subtitle={info.tagline}
            light
          />
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="font-display text-2xl font-semibold text-coffee-700">Nuestra historia</h3>
            <div className="my-4 h-px w-12 bg-gold-400/60" />
            <p className="text-lg leading-relaxed text-coffee-600">{info.history}</p>

            <div className="mt-6 aspect-video overflow-hidden rounded-2xl border border-champagne-200 shadow-lg">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/caIUYhT58Yo"
                title="Parroquia San José de Calasanz"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            <h3 className="mt-12 font-display text-2xl font-semibold text-coffee-700">Nuestra misión</h3>
            <div className="my-4 h-px w-12 bg-gold-400/60" />
            <p className="text-lg leading-relaxed text-coffee-600">{info.mission}</p>

            <blockquote className="mt-10 rounded-xl border-l-4 border-gold-400 bg-champagne-50 p-6 italic text-coffee-600">
              «Si desde la infancia el niño es imbuido diligentemente en la
              Piedad y las Letras, se puede esperar con fundamento un feliz
              transcurso de toda su vida.»
              <footer className="mt-2 text-sm not-italic text-gold-600">
                — San José de Calasanz
              </footer>
            </blockquote>
          </div>

          <aside className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-champagne-200 shadow-lg">
              <Image
                src="/iglesia-fachada.jpg"
                alt="Parroquia San José de Calasanz"
                width={700}
                height={500}
                className="h-60 w-full object-cover"
              />
            </div>
            <div className="rounded-2xl border border-champagne-200 bg-champagne-50 p-6">
              <h4 className="font-display text-xl text-coffee-700">Datos de la parroquia</h4>
              <dl className="mt-4 space-y-3">
                {datos.map((d) => (
                  <div key={d.label} className="flex flex-col">
                    <dt className="text-xs uppercase tracking-[0.2em] text-gold-600">
                      {d.label}
                    </dt>
                    <dd className="text-coffee-700">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
