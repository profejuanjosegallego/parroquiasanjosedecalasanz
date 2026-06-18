import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Workshop from "@/lib/models/Workshop";
import { requireAdmin, serialize } from "@/lib/guard";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;

  await connectDB();
  const docs = await Workshop.find().sort({ order: 1 }).lean();
  return NextResponse.json(serialize(docs));
}

export async function POST(request: Request) {
  const { response } = await requireAdmin();
  if (response) return response;

  const body = await request.json();
  if (!body.title || !body.description) {
    return NextResponse.json(
      { error: "El título y la descripción son obligatorios." },
      { status: 400 }
    );
  }

  await connectDB();
  const doc = await Workshop.create({
    title: body.title,
    description: body.description,
    schedule: body.schedule || undefined,
    location: body.location || undefined,
    imageUrl: body.imageUrl || undefined,
    active: body.active ?? true,
    order: Number(body.order) || 0,
  });
  return NextResponse.json(serialize(doc), { status: 201 });
}
