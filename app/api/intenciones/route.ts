import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import MassIntention, { INTENTION_TYPES } from "@/lib/models/MassIntention";
import { getSession } from "@/lib/auth";

/** Crear una intención de misa (público, sin login). */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { requesterName, phone, forWhom, preferredDate } = body;
    // Normalizar a NFC para evitar problemas de tildes descompuestas.
    const type =
      typeof body.type === "string" ? body.type.normalize("NFC") : body.type;
    const validTypes = INTENTION_TYPES.map((t) => t.normalize("NFC"));

    if (!requesterName || !phone || !type || !forWhom || !preferredDate) {
      return NextResponse.json(
        { error: "Por favor completa todos los campos obligatorios." },
        { status: 400 }
      );
    }
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { error: "Tipo de intención no válido." },
        { status: 400 }
      );
    }

    await connectDB();
    await MassIntention.create({
      requesterName,
      phone,
      email: body.email || undefined,
      type,
      forWhom,
      preferredDate: new Date(preferredDate),
      preferredMass: body.preferredMass || undefined,
      message: body.message || undefined,
      status: "pendiente",
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Error al crear intención:", err);
    return NextResponse.json(
      { error: "No se pudo enviar la solicitud. Intenta de nuevo." },
      { status: 500 }
    );
  }
}

/** Listar intenciones (solo administrador). */
export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  await connectDB();
  const intentions = await MassIntention.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json(JSON.parse(JSON.stringify(intentions)));
}
