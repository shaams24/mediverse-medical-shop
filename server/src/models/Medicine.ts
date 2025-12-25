import mongoose, { Document, Schema } from "mongoose";

export interface IMedicine extends Document {
  name: string;
  category: string;
  description: string;
  dosage: string;
  manufacturer: string;
  sideEffects?: string;
  price: number;
  stock: number;
  imageUrl?: string;
  requiresPrescription: boolean;
}

const medicineSchema = new Schema<IMedicine>(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    dosage: { type: String, required: true },
    manufacturer: { type: String, required: true },
    sideEffects: String,
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    imageUrl: String,
    requiresPrescription: { type: Boolean, default: false }
  },
  { timestamps: true }
);

medicineSchema.index({ name: "text", category: "text" });

export const Medicine = mongoose.model<IMedicine>("Medicine", medicineSchema);
