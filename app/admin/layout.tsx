import { getSession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: "Administración",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  // Sin sesión solo se llega a /admin/login (lo garantiza proxy.ts):
  // se muestra la página sin el armazón del panel.
  if (!session) {
    return <>{children}</>;
  }

  return <AdminShell adminName={session.name}>{children}</AdminShell>;
}
