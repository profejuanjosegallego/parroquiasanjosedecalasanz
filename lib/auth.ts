import { cookies } from "next/headers";
import { SESSION_COOKIE } from "./constants";
import { verifySessionToken, type SessionPayload } from "./jwt";

export type { SessionPayload } from "./jwt";
export {
  createSessionToken,
  verifySessionToken,
  SESSION_MAX_AGE,
} from "./jwt";

/** Lee la cookie de sesión (en Server Components o Route Handlers). */
export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

/** Lanza si no hay sesión válida. Útil al inicio de Route Handlers admin. */
export async function requireSession(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}
