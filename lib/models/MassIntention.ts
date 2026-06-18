import mongoose, { Schema, model, models } from "mongoose";

export const INTENTION_TYPES = [
  "Por un difunto",
  "Acción de gracias",
  "Por la salud",
  "Intención especial",
] as const;

export const INTENTION_STATUSES = [
  "pendiente",
  "aprobada",
  "rechazada",
] as const;

export type IntentionType = (typeof INTENTION_TYPES)[number];
export type IntentionStatus = (typeof INTENTION_STATUSES)[number];

/** Solicitud de intención de misa enviada por un feligrés (sin login). */
export interface IMassIntention {
  _id: string;
  requesterName: string;
  phone: string;
  email?: string;
  type: IntentionType;
  forWhom: string;
  preferredDate: Date;
  preferredMass?: string;
  message?: string;
  status: IntentionStatus;
  adminNote?: string;
  createdAt: Date;
  updatedAt: Date;
}

const MassIntentionSchema = new Schema<IMassIntention>(
  {
    requesterName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    type: { type: String, enum: INTENTION_TYPES, required: true },
    forWhom: { type: String, required: true, trim: true },
    preferredDate: { type: Date, required: true },
    preferredMass: { type: String, trim: true },
    message: { type: String, trim: true },
    status: { type: String, enum: INTENTION_STATUSES, default: "pendiente" },
    adminNote: { type: String, trim: true },
  },
  { timestamps: true }
);

export default (models.MassIntention as mongoose.Model<IMassIntention>) ||
  model<IMassIntention>("MassIntention", MassIntentionSchema);
