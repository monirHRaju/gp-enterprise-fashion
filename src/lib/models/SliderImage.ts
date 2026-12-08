import mongoose, { Schema, Document } from "mongoose";
import { ISliderImage } from "@/types";

export interface ISliderImageDocument
  extends Omit<ISliderImage, "_id">,
    Document {}

const SliderImageSchema = new Schema<ISliderImageDocument>(
  {
    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
    },
    publicId: {
      type: String,
      required: [true, "Cloudinary public ID is required"],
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

const SliderImage =
  mongoose.models.SliderImage ||
  mongoose.model<ISliderImageDocument>("SliderImage", SliderImageSchema);

export default SliderImage;