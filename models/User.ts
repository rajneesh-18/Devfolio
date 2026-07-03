import { Schema, model, models, type Model, type Types } from "mongoose";
import type { SkillCategory, SkillLevel } from "@/types";

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  avatar: string;
  username: string;
  bio: string;
  location: string;
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    website: string;
  };
  skills: Array<{
    name: string;
    category: SkillCategory;
    level: SkillLevel;
    order: number;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const SkillSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["Frontend", "Backend", "Tools"],
      required: true,
    },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Expert"],
      required: true,
    },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, select: false },
    avatar: { type: String, default: "" },
    username: { type: String, required: true, unique: true, lowercase: true },
    bio: { type: String, default: "" },
    location: { type: String, default: "" },
    socialLinks: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      twitter: { type: String, default: "" },
      website: { type: String, default: "" },
    },
    skills: { type: [SkillSchema], default: [] },
  },
  { timestamps: true }
);

const User: Model<IUser> =
  (models.User as Model<IUser>) || model<IUser>("User", UserSchema);

export default User;
