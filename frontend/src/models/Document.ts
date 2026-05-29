import mongoose, { Schema, Document as MongooseDocument } from "mongoose";

export interface IDocument extends MongooseDocument {
  userId: mongoose.Types.ObjectId;
  title: string;
  fileUrl: string;
  fileType: string;
  extractedText?: string;
  summary?: string;
  isVectorized: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DocumentSchema = new Schema<IDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileType: { type: String, required: true },
    extractedText: { type: String },
    summary: { type: String },
    isVectorized: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Document = mongoose.models.Document || mongoose.model<IDocument>("Document", DocumentSchema);
