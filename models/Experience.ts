import { Schema, model, models, type Model, type Types } from "mongoose";
import type { ExperienceType } from "@/types";

export interface IExperience {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  type: ExperienceType;
  title: string;
  company: string;
  duration: string;
  description: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["work", "education"],
      required: true,
    },
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    duration: { type: String, default: "" },
    description: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Experience: Model<IExperience> =
  (models.Experience as Model<IExperience>) ||
  model<IExperience>("Experience", ExperienceSchema);

export default Experience;
