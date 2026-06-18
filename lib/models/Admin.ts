import mongoose, { Schema, model, models } from "mongoose";

export interface IAdmin {
  _id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
}

const AdminSchema = new Schema<IAdmin>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export default (models.Admin as mongoose.Model<IAdmin>) ||
  model<IAdmin>("Admin", AdminSchema);
