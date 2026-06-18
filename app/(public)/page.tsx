import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SacramentIcon from "@/components/SacramentIcon";
import {
  getSiteInfo,
  getMassesGrouped,
  getSacraments,
  getWorkshops,
  getInitiatives,
} from "@/lib/data";

export default async function HomePage() {
  const [info, masses, sacraments, workshops, initiatives] = await Promise.all([
    getSiteInfo(),
    getMassesGrouped(),
    getSacraments(),
    getWorkshops(),
    getInitiatives(),
  ]);

  return (
    <>
      {/* HERO — diseño dividido: texto + foto vertical enmarcada */}
      <section className="relative isolate overflow-hidden bg-coffee-700 bg-texture text-champagne-50">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <div className="fade-up text-center lg:text-left">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.4em] text-gold-400">
              Padres Escolapios · Medellín
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] sm:text-6xl">
              {info.parishName}
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-champagne-100/85 lg:mx-0">
              {info.tagline}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link
                href="/misas"
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3 font-medium tracking-wide text-white shadow-lg transition hover:bg-gold-400"
              >
                <Calendar className="h-4 w-4" /> Horario de Eucaristías
              </Link>
              <Link
                href="/intenciones"
                className="inline-flex items-center gap-2 rounded-full border border-champagne-100/40 px-7 py-3 font-medium tracking-wide text-champagne-50 transition hover:bg-champagne-50/10"
              >
                Solicitar una intención
              </Link>
            </div>
          </div>

          <div className="fade-up relative mx-auto w-full max-w-sm">
            {/* Marco dorado decorativo detrás */}
            <div className="absolute -right-4 -top-4 hidden h-full w-full rounded-2xl border border-gold-400/50 sm:block" />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-gold-400/30">
              <Image
                src="/iglesia-fachada.jpg"
                alt="Fachada de la Parroquia San José de Calasanz"
                width={480}
                height={640}
                priority
                quality={95}
                sizes="(max-width: 1024px) 90vw, 420px"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* BIENVENIDA */}
      <section className="bg-cream py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Bienvenidos"
              title="Una casa de oración para tu familia"
              align="left"
            />
            <p className="mt-2 text-lg leading-relaxed text-coffee-500">
              {info.mission}
            </p>
            <Link
              href="/informacion"
              className="mt-7 inline-flex items-center gap-2 font-medium text-gold-600 hover:text-gold-500"
            >
              Conoce nuestra historia
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-2xl border border-champagne-200 shadow-xl">
              <Image
                src="/iglesia-interior.jpg"
                alt="Interior del templo de la Parroquia San José de Calasanz"
                width={1200}
                height={675}
                quality={90}
                sizes="(max-width: 1024px) 90vw, 540px"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold-400/20" />
            </div>
          </div>
        </div>
      </section>

      {/* EUCARISTÍA (resumen) */}
      <section className="bg-champagne-50 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Te esperamos"
            title="Horario de Eucaristías"
            subtitle="Celebramos la Eucaristía todos los días. Ven a encontrarte con el Señor."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {masses.map((day) => (
              <div
                key={day.dayIndex}
                className="rounded-2xl border border-champagne-200 bg-cream p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-display text-xl font-semibold text-coffee-700">
                  {day.dayName}
                </h3>
                <div className="my-3 h-px w-10 bg-gold-400/60" />
                <ul className="space-y-2 text-coffee-500">
                  {day.times.map((t, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gold-500" />
                      {t.label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SACRAMENTOS */}
      {sacraments.length > 0 && (
        <section className="bg-cream py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading
              eyebrow="Vida sacramental"
              title="Sacramentos"
              subtitle="Conoce los requisitos para celebrar cada sacramento en nuestra parroquia."
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sacraments.map((s) => (
                <Link
                  key={s._id}
                  href={`/sacramentos#${s.slug}`}
                  className="group rounded-2xl border border-champagne-200 bg-champagne-50 p-7 transition hover:-translate-y-1 hover:border-gold-400 hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15 text-gold-600">
                    <SacramentIcon slug={s.slug} className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-coffee-700">
                    {s.name}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-coffee-500">{s.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold-600 group-hover:gap-2">
                    Ver requisitos <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TALLERES E INICIATIVAS */}
      {(workshops.length > 0 || initiatives.length > 0) && (
        <section className="bg-champagne-50 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
            {workshops.length > 0 && (
              <div>
                <SectionHeading eyebrow="Formación" title="Talleres y grupos" align="left" />
                <ul className="mt-6 space-y-4">
                  {workshops.slice(0, 4).map((w) => (
                    <li
                      key={w._id}
                      className="rounded-xl border border-champagne-200 bg-cream p-5"
                    >
                      <p className="font-display text-lg font-semibold text-coffee-700">{w.title}</p>
                      {w.schedule && (
                        <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-gold-600">
                          <Clock className="h-3.5 w-3.5" /> {w.schedule}
                        </p>
                      )}
                      <p className="mt-1.5 text-coffee-500">{w.description}</p>
                    </li>
                  ))}
                </ul>
                <Link href="/talleres" className="mt-5 inline-flex items-center gap-1 font-medium text-gold-600 hover:gap-2">
                  Ver todos los talleres <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
            {initiatives.length > 0 && (
              <div>
                <SectionHeading eyebrow="Comunidad" title="Iniciativas" align="left" />
                <ul className="mt-6 space-y-4">
                  {initiatives.slice(0, 4).map((it) => (
                    <li
                      key={it._id}
                      className="rounded-xl border border-champagne-200 bg-cream p-5"
                    >
                      <p className="font-display text-lg font-semibold text-coffee-700">{it.title}</p>
                      <p className="mt-1.5 text-coffee-500">{it.description}</p>
                    </li>
                  ))}
                </ul>
                <Link href="/iniciativas" className="mt-5 inline-flex items-center gap-1 font-medium text-gold-600 hover:gap-2">
                  Ver todas las iniciativas <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* LLAMADO INTENCIONES */}
      <section className="relative overflow-hidden bg-coffee-700 bg-texture py-20 text-center text-champagne-50">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            ¿Deseas ofrecer una Eucaristía?
          </h2>
          <p className="mt-4 text-lg text-champagne-100/85">
            Solicita una intención por un ser querido, en acción de gracias o por
            una intención especial. Con gusto la recibiremos.
          </p>
          <Link
            href="/intenciones"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold-500 px-8 py-3 font-medium text-white shadow-lg transition hover:bg-gold-400"
          >
            Solicitar intención de Eucaristía <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
