import Link from "next/link";
import { Cross, MapPin, Phone, MessageCircle, Mail } from "lucide-react";
import type { ISiteInfo } from "@/lib/models/SiteInfo";

export default function SiteFooter({ info }: { info: ISiteInfo }) {
  const year = 2026;
  const waDigits = info.whatsapp?.replace(/\D/g, "");

  return (
    <footer className="mt-auto bg-coffee-700 bg-texture text-champagne-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-gold-400">
            <Cross className="h-5 w-5" />
            <h3 className="font-display text-xl font-semibold text-champagne-50">
              {info.parishName}
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-champagne-100/75">
            {info.tagline}
          </p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Padres Escolapios
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gold-400">
            Secciones
          </h4>
          <ul className="space-y-2 text-sm text-champagne-100/80">
            <li><Link href="/informacion" className="hover:text-champagne-50">Información</Link></li>
            <li><Link href="/misas" className="hover:text-champagne-50">Horario de Eucaristías</Link></li>
            <li><Link href="/sacramentos" className="hover:text-champagne-50">Sacramentos</Link></li>
            <li><Link href="/talleres" className="hover:text-champagne-50">Talleres</Link></li>
            <li><Link href="/iniciativas" className="hover:text-champagne-50">Iniciativas</Link></li>
            <li><Link href="/intenciones" className="hover:text-champagne-50">Intenciones de Eucaristía</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gold-400">
            Contacto
          </h4>
          <ul className="space-y-2.5 text-sm text-champagne-100/80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /> {info.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-gold-400" /> {info.phone}
            </li>
            {waDigits && (
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-400" />
                <a
                  href={`https://wa.me/57${waDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-champagne-50"
                >
                  {info.whatsapp}
                </a>
              </li>
            )}
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <a href={`mailto:${info.email}`} className="break-all hover:text-champagne-50">
                {info.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gold-400">
            Despacho parroquial
          </h4>
          <p className="text-sm text-champagne-100/80">{info.officeHours}</p>
          <p className="mt-4 text-sm text-champagne-100/80">
            Párroco: {info.parishPriest}
          </p>
          <p className="mt-1 text-xs text-champagne-100/65">
            Vicaría {info.vicaria} · Arciprestazgo {info.arciprestazgo}
          </p>
        </div>
      </div>

      <div className="border-t border-champagne-100/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-champagne-100/65 sm:flex-row">
          <p>© {year} {info.parishName}. Todos los derechos reservados.</p>
          <Link href="/admin/login" className="hover:text-champagne-50">
            Administración
          </Link>
        </div>
      </div>
    </footer>
  );
}
