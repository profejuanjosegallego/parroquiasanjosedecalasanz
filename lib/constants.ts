export const DAY_NAMES = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Días festivos",
] as const;

export const SESSION_COOKIE = "parroquia_session";

/** Tipos de intención de misa (versión segura para el cliente, sin mongoose). */
export const INTENTION_TYPE_OPTIONS = [
  "Por un difunto",
  "Acción de gracias",
  "Por la salud",
  "Intención especial",
] as const;

export const INTENTION_STATUS_OPTIONS = [
  "pendiente",
  "aprobada",
  "rechazada",
] as const;
