import mongoose, { Schema, Document } from "mongoose";
import { IPageContent, PageType } from "@/types";

export interface IPageContentDocument
  extends Omit<IPageContent, "_id">,
    Document {}

const ImageSchema = new Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
  },
  { _id: false }
);

const PageContentSchema = new Schema<IPageContentDocument>(
  {
    page: {
      type: String,
      enum: ["about", "quality", "buyers", "home-features"],
      required: [true, "Page identifier is required"],
      unique: true,
    },
    title: {
      type: String,
      default: "",
    },
    body: {
      type: String,
      default: "",
    },
    images: {
      type: [ImageSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const PageContent =
  mongoose.models.PageContent ||
  mongoose.model<IPageContentDocument>("PageContent", PageContentSchema);

export default PageContent;