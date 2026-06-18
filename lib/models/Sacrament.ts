import mongoose, { Schema, model, models } from "mongoose";

/** Sacramentos: descripción y requisitos. */
export interface ISacrament {
  _id: string;
  name: string;
  slug: string;
  icon?: string;
  summary: string;
  requirements: string[];
  contactNote?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const SacramentSchema = new Schema<ISacrament>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    icon: { type: String, trim: true },
    summary: { type: String, required: true },
    requirements: { type: [String], default: [] },
    contactNote: { type: String, trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default (models.Sacrament as mongoose.Model<ISacrament>) ||
  model<ISacrament>("Sacrament", SacramentSchema);
