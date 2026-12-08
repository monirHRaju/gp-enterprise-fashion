import mongoose, { Schema, Document } from "mongoose";
import { IBuyer } from "@/types";

export interface IBuyerDocument extends Omit<IBuyer, "_id">, Document {}

const BuyerSchema = new Schema<IBuyerDocument>(
  {
    name: {
      type: String,
      required: [true, "Buyer name is required"],
      trim: true,
    },
    country: {
      type: String,
      default: "",
      trim: true,
    },
    logo: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Buyer =
  mongoose.models.Buyer ||
  mongoose.model<IBuyerDocument>("Buyer", BuyerSchema);

export default Buyer;