import PhotographyClient from "@/components/PhotographyClient";
import { Metadata } from "next";
import connectToDatabase from "@/lib/mongodb";
import Album from "@/lib/models/Album";

export const metadata: Metadata = {
  title: "Photography | Golden Aura Photography",
  description: "Explore our signature, intimate, and love story photography collections.",
};

// Disable cache so new albums show up immediately after creation
export const revalidate = 0; 

async function getAlbums() {
  try {
    await connectToDatabase();
    const albums = await Album.find({}).sort({ createdAt: -1 }).lean();
    
    // Convert ObjectIds to strings to pass to the Client Component
    return albums.map((album: any) => ({
      _id: album._id.toString(),
      couplesNames: album.couplesNames,
      location: album.location,
      eventType: album.eventType,
      coverPhotoUrl: album.coverPhotoUrl,
      photosUrls: album.photosUrls.map((p: any) => ({
        publicId: p.publicId,
        url: p.url
      })),
    }));
  } catch (error) {
    console.error("Failed to fetch albums:", error);
    return [];
  }
}

export default async function PhotographyPage() {
  const albums = await getAlbums();
  return <PhotographyClient initialAlbums={albums} />;
}
