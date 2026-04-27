import mongoose, { Schema, Document } from "mongoose";

export interface IPhoto {
  publicId: string;
  url: string;
}

export interface IAlbum extends Document {
  couplesNames: string;
  location: string;
  eventType: string;
  coverPhotoUrl: string;
  photosUrls: IPhoto[];
  createdAt: Date;
  updatedAt: Date;
}

const AlbumSchema = new Schema<IAlbum>(
  {
    couplesNames: { type: String, required: true },
    location: { type: String, required: true },
    eventType: { type: String, required: true },
    coverPhotoUrl: { type: String, required: true },
    photosUrls: [
      {
        publicId: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Album || mongoose.model<IAlbum>("Album", AlbumSchema);
