import type { Metadata } from "next";
import { MapPin, Phone, MessageCircle, Mail, Clock, type LucideProps } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { getSiteInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacto y ubicación",
  description:
    "Dirección, teléfono, WhatsApp y horario de despacho de la Parroquia San José de Calasanz, Medellín.",
};

export default async function ContactoPage() {
  const info = await getSiteInfo();
  const waDigits = info.whatsapp?.replace(/\D/g, "");

  const items: {
    label: string;
    value: string;
    Icon: React.ComponentType<LucideProps>;
    href?: string;
  }[] = [
    { label: "Dirección", value: info.address, Icon: MapPin },
    { label: "Teléfono", value: info.phone, Icon: Phone, href: `tel:${info.phone.replace(/\s/g, "")}` },
    {
      label: "WhatsApp",
      value: info.whatsapp,
      Icon: MessageCircle,
      href: waDigits ? `https://wa.me/57${waDigits}` : undefined,
    },
    { label: "Correo", value: info.email, Icon: Mail, href: `mailto:${info.email}` },
    { label: "Despacho", value: info.officeHours, Icon: Clock },
  ];

  return (
    <>
      <section className="bg-coffee-700 bg-texture py-16 text-center text-champagne-50">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading
            eyebrow="Estamos para servirte"
            title="Contacto y ubicación"
            light
          />
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl font-semibold text-coffee-700">
              Datos de contacto
            </h3>
            <div className="my-4 h-px w-12 bg-gold-400/60" />
            <ul className="space-y-4">
              {items.map(({ label, value, Icon, href }) => (
                <li
                  key={label}
                  className="flex items-start gap-4 rounded-2xl border border-champagne-200 bg-champagne-50 p-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-gold-600">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-lg text-coffee-700 hover:text-gold-600"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-lg text-coffee-700">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl font-semibold text-coffee-700">
              Cómo llegar
            </h3>
            <div className="my-4 h-px w-12 bg-gold-400/60" />
            <div className="overflow-hidden rounded-2xl border border-champagne-200 shadow-lg">
              <iframe
                src={info.mapEmbedUrl}
                title="Ubicación de la parroquia"
                className="h-[420px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
