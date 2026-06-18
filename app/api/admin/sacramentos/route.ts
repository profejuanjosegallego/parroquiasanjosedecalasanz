import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Sacrament from "@/lib/models/Sacrament";
import { requireAdmin, serialize } from "@/lib/guard";

function toSlug(text: string): string {
  const accents: Record<string, string> = {
    á: "a", é: "e", í: "i", ó: "o", ú: "u", ü: "u", ñ: "n",
  };
  return text
    .toLowerCase()
    .replace(/[áéíóúüñ]/g, (c) => accents[c] ?? c)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalizeRequirements(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string")
    return value.split("\n").map((s) => s.trim()).filter(Boolean);
  return [];
}

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;

  await connectDB();
  const docs = await Sacrament.find().sort({ order: 1 }).lean();
  return NextResponse.json(serialize(docs));
}

export async function POST(request: Request) {
  const { response } = await requireAdmin();
  if (response) return response;

  const body = await request.json();
  if (!body.name || !body.summary) {
    return NextResponse.json(
      { error: "El nombre y la descripción son obligatorios." },
      { status: 400 }
    );
  }

  await connectDB();
  const doc = await Sacrament.create({
    name: body.name,
    slug: body.slug ? toSlug(body.slug) : toSlug(body.name),
    icon: body.icon || undefined,
    summary: body.summary,
    requirements: normalizeRequirements(body.requirements),
    contactNote: body.contactNote || undefined,
    order: Number(body.order) || 0,
  });
  return NextResponse.json(serialize(doc), { status: 201 });
}
