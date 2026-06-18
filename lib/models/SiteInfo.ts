import mongoose, { Schema, model, models } from "mongoose";

/**
 * Información general y de contacto de la parroquia.
 * Documento único identificado por key = "main", editable desde el panel admin.
 */
export interface ISiteInfo {
  _id: string;
  key: string;
  parishName: string;
  tagline: string;
  history: string;
  mission: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  officeHours: string;
  parishPriest: string;
  vicaria: string;
  arciprestazgo: string;
  mapEmbedUrl: string;
  facebookUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SiteInfoSchema = new Schema<ISiteInfo>(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    parishName: { type: String, default: "Parroquia San José de Calasanz" },
    tagline: { type: String, default: "" },
    history: { type: String, default: "" },
    mission: { type: String, default: "" },
    address: { type: String, default: "" },
    phone: { type: String, default: "" },
    whatsapp: { type: String, default: "" },
    email: { type: String, default: "" },
    officeHours: { type: String, default: "" },
    parishPriest: { type: String, default: "" },
    vicaria: { type: String, default: "" },
    arciprestazgo: { type: String, default: "" },
    mapEmbedUrl: { type: String, default: "" },
    facebookUrl: { type: String, default: "" },
    instagramUrl: { type: String, default: "" },
    youtubeUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export default (models.SiteInfo as mongoose.Model<ISiteInfo>) ||
  model<ISiteInfo>("SiteInfo", SiteInfoSchema);
