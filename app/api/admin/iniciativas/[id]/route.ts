import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Initiative from "@/lib/models/Initiative";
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
  const doc = await Initiative.findByIdAndUpdate(
    id,
    {
      title: body.title,
      description: body.description,
      imageUrl: body.imageUrl || undefined,
      active: body.active ?? true,
      order: Number(body.order) || 0,
    },
    { returnDocument: "after" }
  ).lean();

  if (!doc) return NextResponse.json({ error: "No encontrada" }, { status: 404 });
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
  await Initiative.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
