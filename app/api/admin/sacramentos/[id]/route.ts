import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Sacrament from "@/lib/models/Sacrament";
import { requireAdmin, serialize } from "@/lib/guard";

function normalizeRequirements(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string")
    return value.split("\n").map((s) => s.trim()).filter(Boolean);
  return [];
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const body = await request.json();

  await connectDB();
  const doc = await Sacrament.findByIdAndUpdate(
    id,
    {
      name: body.name,
      icon: body.icon || undefined,
      summary: body.summary,
      requirements: normalizeRequirements(body.requirements),
      contactNote: body.contactNote || undefined,
      order: Number(body.order) || 0,
    },
    { returnDocument: "after" }
  ).lean();

  if (!doc) return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  return NextResponse.json(serialize(doc));
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  await connectDB();
  await Sacrament.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
