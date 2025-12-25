import mongoose, { Document, Schema, Types } from "mongoose";

export interface IOrderItem {
  medicine: Types.ObjectId;
  name: string;
  quantity: number;
  price: number;
}

export interface IOrder extends Document {
  user: Types.ObjectId;
  items: IOrderItem[];
  totalAmount: number;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    state?: string;
    country: string;
    postalCode: string;
    phone: string;
  };
  paymentMethod: "COD" | "CARD" | "BKASH" | "NAGAD" | "Credit Card" | "Debit" | "PayPal";
  prescriptionUrl?: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
}

const orderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: [
      {
        medicine: { type: Schema.Types.ObjectId, ref: "Medicine", required: true },
        name: String,
        quantity: Number,
        price: Number
      }
    ],
    totalAmount: { type: Number, required: true },
    shippingAddress: {
      fullName: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String },
      country: { type: String, required: true },
      postalCode: { type: String, required: true },
      phone: { type: String, required: true }
    },
    paymentMethod: {
      type: String,
      enum: ["COD", "CARD", "BKASH", "NAGAD", "Credit Card", "Debit", "PayPal"],
      default: "COD"
    },
    prescriptionUrl: String,
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export const Order = mongoose.model<IOrder>("Order", orderSchema);
