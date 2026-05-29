import mongoose, { Schema, Document as MongooseDocument } from "mongoose";

export interface IFlashcard extends MongooseDocument {
  userId: mongoose.Types.ObjectId;
  documentId: mongoose.Types.ObjectId;
  front: string;
  back: string;
  masteryLevel: number; // 0 to 100
  nextReviewDate: Date;
  createdAt: Date;
}

const FlashcardSchema = new Schema<IFlashcard>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    documentId: { type: Schema.Types.ObjectId, ref: "Document", required: true },
    front: { type: String, required: true },
    back: { type: String, required: true },
    masteryLevel: { type: Number, default: 0 },
    nextReviewDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Flashcard = mongoose.models.Flashcard || mongoose.model<IFlashcard>("Flashcard", FlashcardSchema);
