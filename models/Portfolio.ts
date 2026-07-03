import { Schema, model, models, type Model, type Types } from "mongoose";
import type { TemplateId } from "@/types";

export interface IPortfolio {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  templateId: TemplateId;
  isPublished: boolean;
  colorScheme: string;
  fontStyle: string;
  sections: {
    showHero: boolean;
    showProjects: boolean;
    showSkills: boolean;
    showExperience: boolean;
    showContact: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

const PortfolioSchema = new Schema<IPortfolio>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    templateId: {
      type: String,
      enum: ["minimal", "darkpro", "gradient", "sidebar", "timeline", "grid"],
      default: "minimal",
    },
    isPublished: { type: Boolean, default: false },
    colorScheme: { type: String, default: "default" },
    fontStyle: { type: String, default: "sans" },
    sections: {
      showHero: { type: Boolean, default: true },
      showProjects: { type: Boolean, default: true },
      showSkills: { type: Boolean, default: true },
      showExperience: { type: Boolean, default: true },
      showContact: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

const Portfolio: Model<IPortfolio> =
  (models.Portfolio as Model<IPortfolio>) ||
  model<IPortfolio>("Portfolio", PortfolioSchema);

export default Portfolio;
