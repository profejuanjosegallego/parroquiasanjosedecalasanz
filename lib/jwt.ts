import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "dev-secret-change-me"
);

const ISSUER = "parroquia-calasanz";
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 horas

export interface SessionPayload {
  adminId: string;
  email: string;
  name: string;
}

/** Firma un JWT de sesión para el administrador. */
export async function createSessionToken(
  payload: SessionPayload
): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(ISSUER)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(secret);
}

/** Verifica un token y devuelve el payload, o null si es inválido. */
export async function verifySessionToken(
  token: string | undefined
): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret, { issuer: ISSUER });
    return {
      adminId: String(payload.adminId),
      email: String(payload.email),
      name: String(payload.name),
    };
  } catch {
    return null;
  }
}
