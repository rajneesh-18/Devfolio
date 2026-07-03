import { Schema, model, models, type Model, type Types } from "mongoose";

export interface IContactMessage {
  _id: Types.ObjectId;
  name: string;
  email: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactMessageSchema = new Schema<IContactMessage>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const ContactMessage: Model<IContactMessage> =
  (models.ContactMessage as Model<IContactMessage>) ||
  model<IContactMessage>("ContactMessage", ContactMessageSchema);

export default ContactMessage;
