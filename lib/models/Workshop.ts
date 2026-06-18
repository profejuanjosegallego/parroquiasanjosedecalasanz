import mongoose, { Schema, model, models } from "mongoose";

/** Talleres y grupos parroquiales. */
export interface IWorkshop {
  _id: string;
  title: string;
  description: string;
  schedule?: string;
  location?: string;
  imageUrl?: string;
  active: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const WorkshopSchema = new Schema<IWorkshop>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    schedule: { type: String, trim: true },
    location: { type: String, trim: true },
    imageUrl: { type: String, trim: true },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default (models.Workshop as mongoose.Model<IWorkshop>) ||
  model<IWorkshop>("Workshop", WorkshopSchema);
