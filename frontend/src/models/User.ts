import mongoose, { Schema, Document as MongooseDocument } from "mongoose";

export interface IUser extends MongooseDocument {
  clerkId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  studyHours: number;
  topicsMastered: number;
  streak: number;
  lastStudyDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    clerkId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    firstName: { type: String },
    lastName: { type: String },
    studyHours: { type: Number, default: 0 },
    topicsMastered: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastStudyDate: { type: Date },
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
