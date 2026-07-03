import { Schema, model, models, type Model, type Types } from "mongoose";
import type { DeviceType } from "@/types";

export interface IAnalytics {
  _id: Types.ObjectId;
  portfolioId: Types.ObjectId;
  visitorIp: string;
  country: string;
  device: DeviceType;
  referrer: string;
  visitedAt: Date;
}

const AnalyticsSchema = new Schema<IAnalytics>({
  portfolioId: {
    type: Schema.Types.ObjectId,
    ref: "Portfolio",
    required: true,
    index: true,
  },
  visitorIp: { type: String, default: "" },
  country: { type: String, default: "" },
  device: {
    type: String,
    enum: ["desktop", "mobile", "tablet"],
    default: "desktop",
  },
  referrer: { type: String, default: "" },
  visitedAt: { type: Date, default: Date.now },
});

const Analytics: Model<IAnalytics> =
  (models.Analytics as Model<IAnalytics>) ||
  model<IAnalytics>("Analytics", AnalyticsSchema);

export default Analytics;
