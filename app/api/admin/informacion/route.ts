import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import SiteInfo from "@/lib/models/SiteInfo";
import { DEFAULT_SITE_INFO } from "@/lib/defaults";
import { requireAdmin, serialize } from "@/lib/guard";

const EDITABLE_FIELDS = [
  "parishName",
  "tagline",
  "history",
  "mission",
  "address",
  "phone",
  "whatsapp",
  "email",
  "officeHours",
  "parishPriest",
  "vicaria",
  "arciprestazgo",
  "mapEmbedUrl",
  "facebookUrl",
  "instagramUrl",
  "youtubeUrl",
] as const;

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;

  await connectDB();
  let info = await SiteInfo.findOne({ key: "main" }).lean();
  if (!info) {
    const created = await SiteInfo.create(DEFAULT_SITE_INFO);
    info = created.toObject();
  }
  return NextResponse.json(serialize(info));
}

export async function PUT(request: Request) {
  const { response } = await requireAdmin();
  if (response) return response;

  const body = await request.json();
  const update: Record<string, unknown> = {};
  for (const field of EDITABLE_FIELDS) {
    if (body[field] !== undefined) update[field] = body[field];
  }

  await connectDB();
  const info = await SiteInfo.findOneAndUpdate({ key: "main" }, update, {
    returnDocument: "after",
    upsert: true,
    setDefaultsOnInsert: true,
  }).lean();

  return NextResponse.json(serialize(info));
}
