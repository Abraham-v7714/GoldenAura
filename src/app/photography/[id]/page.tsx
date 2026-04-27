import Link from "next/link";
import connectToDatabase from "@/lib/mongodb";
import Album from "@/lib/models/Album";
import { notFound } from "next/navigation";

async function getAlbum(id: string) {
  try {
    await connectToDatabase();
    const album = await Album.findById(id).lean();
    if (!album) return null;
    
    // Serialize MongoDB data for Next.js Server Components
    return JSON.parse(JSON.stringify(album));
  } catch (error) {
    console.error("Fetch album error:", error);
    return null;
  }
}

export default async function AlbumPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const album = await getAlbum(id);

  if (!album) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 px-4 sm:px-8">
      <div className="container mx-auto max-w-7xl">
        
        {/* Navigation */}
        <Link 
          href="/photography" 
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-12 font-sans text-sm tracking-widest uppercase group"
        >
          <span className="mr-2 transition-transform group-hover:-translate-x-1">←</span>
          Back to Gallery
        </Link>

        {/* Header */}
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading text-foreground mb-4">
            {album.couplesNames}
          </h1>
          <div className="flex flex-wrap gap-4 text-muted-foreground font-sans uppercase tracking-widest text-sm">
            <span>{album.location}</span>
            <span className="text-border">|</span>
            <span>{album.eventType}</span>
          </div>
        </header>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {album.photosUrls.map((photo: any, index: number) => (
            <div 
              key={photo.publicId || index} 
              className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-md bg-secondary/20 group"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.url}
                alt={`${album.couplesNames} photo ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
        
        {album.photosUrls.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-sans">No photos in this album yet.</p>
          </div>
        )}

      </div>
    </div>
  );
}
