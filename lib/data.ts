import { connectDB } from "./mongodb";
import SiteInfo, { type ISiteInfo } from "./models/SiteInfo";
import Mass from "./models/Mass";
import Sacrament, { type ISacrament } from "./models/Sacrament";
import Workshop, { type IWorkshop } from "./models/Workshop";
import Initiative, { type IInitiative } from "./models/Initiative";
import { DEFAULT_SITE_INFO } from "./defaults";
import { DAY_NAMES } from "./constants";
import { formatTime } from "./format";

/** Serializa un documento de mongoose a objeto plano con _id string. */
function plain<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

export async function getSiteInfo(): Promise<ISiteInfo> {
  await connectDB();
  const info = await SiteInfo.findOne({ key: "main" }).lean();
  if (!info) {
    return { ...DEFAULT_SITE_INFO } as unknown as ISiteInfo;
  }
  return plain<ISiteInfo>(info);
}

export interface MassDay {
  dayIndex: number;
  dayName: string;
  times: { time: string; label: string; note?: string }[];
}

export async function getMassesGrouped(): Promise<MassDay[]> {
  await connectDB();
  const masses = await Mass.find().sort({ dayIndex: 1, time: 1 }).lean();
  const groups: MassDay[] = [];

  for (let i = 0; i < DAY_NAMES.length; i++) {
    const dayMasses = masses
      .filter((m) => m.dayIndex === i)
      .map((m) => ({ time: m.time, label: formatTime(m.time), note: m.note }));
    if (dayMasses.length > 0) {
      groups.push({ dayIndex: i, dayName: DAY_NAMES[i], times: dayMasses });
    }
  }
  return groups;
}

export async function getSacraments(): Promise<ISacrament[]> {
  await connectDB();
  const docs = await Sacrament.find().sort({ order: 1 }).lean();
  return plain<ISacrament[]>(docs);
}

export async function getSacramentBySlug(
  slug: string
): Promise<ISacrament | null> {
  await connectDB();
  const doc = await Sacrament.findOne({ slug }).lean();
  return doc ? plain<ISacrament>(doc) : null;
}

export async function getWorkshops(
  onlyActive = true
): Promise<IWorkshop[]> {
  await connectDB();
  const filter = onlyActive ? { active: true } : {};
  const docs = await Workshop.find(filter).sort({ order: 1 }).lean();
  return plain<IWorkshop[]>(docs);
}

export async function getInitiatives(
  onlyActive = true
): Promise<IInitiative[]> {
  await connectDB();
  const filter = onlyActive ? { active: true } : {};
  const docs = await Initiative.find(filter).sort({ order: 1 }).lean();
  return plain<IInitiative[]>(docs);
}
