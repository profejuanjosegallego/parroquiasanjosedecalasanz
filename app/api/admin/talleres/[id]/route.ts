import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Workshop from "@/lib/models/Workshop";
import { requireAdmin, serialize } from "@/lib/guard";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const body = await request.json();

  await connectDB();
  const doc = await Workshop.findByIdAndUpdate(
    id,
    {
      title: body.title,
      description: body.description,
      schedule: body.schedule || undefined,
      location: body.location || undefined,
      imageUrl: body.imageUrl || undefined,
      active: body.active ?? true,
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
  await Workshop.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
