import mongoose, { Schema, Document } from "mongoose";

export interface IFilm extends Document {
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const FilmSchema = new Schema<IFilm>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    videoUrl: { type: String, required: true },
    thumbnailUrl: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Film || mongoose.model<IFilm>("Film", FilmSchema);
