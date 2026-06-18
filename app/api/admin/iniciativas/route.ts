import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Initiative from "@/lib/models/Initiative";
import { requireAdmin, serialize } from "@/lib/guard";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;

  await connectDB();
  const docs = await Initiative.find().sort({ order: 1 }).lean();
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
  const doc = await Initiative.create({
    title: body.title,
    description: body.description,
    imageUrl: body.imageUrl || undefined,
    active: body.active ?? true,
    order: Number(body.order) || 0,
  });
  return NextResponse.json(serialize(doc), { status: 201 });
}
