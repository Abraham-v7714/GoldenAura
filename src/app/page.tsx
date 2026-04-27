import Hero from "@/components/Hero";
import EditorialFeature from "@/components/EditorialFeature";
import GalleryGrid from "@/components/GalleryGrid";
import connectToDatabase from "@/lib/mongodb";
import Album from "@/lib/models/Album";

async function getRecentAlbums() {
  try {
    await connectToDatabase();
    // Fetch only the 4 most recent albums for the home page preview
    const albums = await Album.find({}).sort({ createdAt: -1 }).limit(4).lean();
    return JSON.parse(JSON.stringify(albums));
  } catch (error) {
    console.error("Failed to fetch recent albums:", error);
    return [];
  }
}

export default async function Home() {
  const albums = await getRecentAlbums();

  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Hero />
      <EditorialFeature />
      <GalleryGrid initialAlbums={albums} />
    </main>
  );
}
