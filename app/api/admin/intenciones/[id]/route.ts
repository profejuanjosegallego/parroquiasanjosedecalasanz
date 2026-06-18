import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import MassIntention, { INTENTION_STATUSES } from "@/lib/models/MassIntention";
import { requireAdmin, serialize } from "@/lib/guard";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const body = await request.json();

  if (body.status && !INTENTION_STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Estado no válido." }, { status: 400 });
  }

  await connectDB();
  const update: Record<string, unknown> = {};
  if (body.status) update.status = body.status;
  if (body.adminNote !== undefined) update.adminNote = body.adminNote;

  const doc = await MassIntention.findByIdAndUpdate(id, update, {
    returnDocument: "after",
  }).lean();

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
  await MassIntention.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
