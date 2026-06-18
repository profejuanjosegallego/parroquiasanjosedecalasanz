import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Mass from "@/lib/models/Mass";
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
  const mass = await Mass.findByIdAndUpdate(
    id,
    {
      dayIndex: Number(body.dayIndex),
      time: body.time,
      note: body.note || undefined,
    },
    { returnDocument: "after" }
  ).lean();

  if (!mass) return NextResponse.json({ error: "No encontrada" }, { status: 404 });
  return NextResponse.json(serialize(mass));
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  await connectDB();
  await Mass.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
