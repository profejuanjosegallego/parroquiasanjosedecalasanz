import { NextResponse } from "next/server";
import { getSession, type SessionPayload } from "./auth";

/**
 * Verifica la sesión del administrador.
 * Devuelve la sesión, o una respuesta 401 si no hay sesión válida.
 */
export async function requireAdmin(): Promise<
  { session: SessionPayload; response: null } | { session: null; response: NextResponse }
> {
  const session = await getSession();
  if (!session) {
    return {
      session: null,
      response: NextResponse.json({ error: "No autorizado" }, { status: 401 }),
    };
  }
  return { session, response: null };
}

export function serialize<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}
