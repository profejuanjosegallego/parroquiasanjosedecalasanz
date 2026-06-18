import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getSiteInfo } from "@/lib/data";

// Renderizar siempre con datos frescos de la base de datos
// para que los cambios del panel admin se reflejen de inmediato.
export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const info = await getSiteInfo();
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter info={info} />
    </>
  );
}
