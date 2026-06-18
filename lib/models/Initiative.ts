import mongoose, { Schema, model, models } from "mongoose";

/** Iniciativas pastorales, sociales y de evangelización. */
export interface IInitiative {
  _id: string;
  title: string;
  description: string;
  imageUrl?: string;
  active: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const InitiativeSchema = new Schema<IInitiative>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    imageUrl: { type: String, trim: true },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default (models.Initiative as mongoose.Model<IInitiative>) ||
  model<IInitiative>("Initiative", InitiativeSchema);
