import mongoose, { Schema, model, models } from "mongoose";

/**
 * Programación de misas. Una misa por documento.
 * dayIndex: 0=Domingo, 1=Lunes ... 6=Sábado, 7=Días festivos.
 * time: formato 24h "HH:mm" (se muestra como "h:mm a.m./p.m.").
 */
export interface IMass {
  _id: string;
  dayIndex: number;
  time: string;
  note?: string;
  createdAt: Date;
  updatedAt: Date;
}

const MassSchema = new Schema<IMass>(
  {
    dayIndex: { type: Number, required: true, min: 0, max: 7 },
    time: { type: String, required: true },
    note: { type: String, trim: true },
  },
  { timestamps: true }
);

export default (models.Mass as mongoose.Model<IMass>) ||
  model<IMass>("Mass", MassSchema);
