import mongoose, { Schema, Document } from "mongoose";
import { IContactInfo } from "@/types";

export interface IContactInfoDocument
  extends Omit<IContactInfo, "_id">,
    Document {}

const ContactInfoSchema = new Schema<IContactInfoDocument>(
  {
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    address: { type: String, default: "" },
    facebook: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    whatsapp: { type: String, default: "" },
  },
  {
    timestamps: true,
  }
);

const ContactInfo =
  mongoose.models.ContactInfo ||
  mongoose.model<IContactInfoDocument>("ContactInfo", ContactInfoSchema);

export default ContactInfo;