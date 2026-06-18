import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Mass from "@/lib/models/Mass";
import { requireAdmin, serialize } from "@/lib/guard";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;

  await connectDB();
  const masses = await Mass.find().sort({ dayIndex: 1, time: 1 }).lean();
  return NextResponse.json(serialize(masses));
}

export async function POST(request: Request) {
  const { response } = await requireAdmin();
  if (response) return response;

  const body = await request.json();
  if (body.dayIndex === undefined || !body.time) {
    return NextResponse.json(
      { error: "El día y la hora son obligatorios." },
      { status: 400 }
    );
  }

  await connectDB();
  const mass = await Mass.create({
    dayIndex: Number(body.dayIndex),
    time: body.time,
    note: body.note || undefined,
  });
  return NextResponse.json(serialize(mass), { status: 201 });
}
