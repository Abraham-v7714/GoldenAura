import { Heart } from "lucide-react";
import connectToDatabase from "@/lib/mongodb";
import Album from "@/lib/models/Album";

async function getInstagramFeed() {
  try {
    await connectToDatabase();
    
    // Fetch recent albums that contain photos
    const albums = await Album.find({ "photosUrls.0": { $exists: true } })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    // Extract all photo URLs from the albums
    const allPhotos: string[] = [];
    albums.forEach((album: any) => {
      if (album.photosUrls && Array.isArray(album.photosUrls)) {
        album.photosUrls.forEach((photo: any) => {
          if (photo.url) allPhotos.push(photo.url);
        });
      }
    });

    // Take the 6 most recent/relevant photos
    const feedPhotos = allPhotos.slice(0, 6);
    
    // Format them for the UI
    return feedPhotos.map((url, i) => ({
      id: `insta-${i}`,
      media_url: url,
      permalink: "https://www.instagram.com/goldenaura.events?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      like_count: Math.floor(Math.random() * 500) + 100,
    }));
  } catch (error) {
    console.error("Failed to fetch feed photos:", error);
    return [];
  }
}

export default async function Footer() {
  const feed = await getInstagramFeed();

  return (
    <footer className="bg-background border-t border-border mt-auto pt-16">
      <div className="container mx-auto px-4 mb-16 text-center">
        <h2 className="text-3xl font-heading text-foreground mb-4">Follow Our Journey</h2>
        <a 
          href="https://www.instagram.com/goldenaura.events?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-primary hover:text-primary/80 font-sans uppercase tracking-widest text-sm transition-colors"
        >
          @goldenaura.events
        </a>
      </div>

      {/* Instagram Feed Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0">
        {feed.map((post) => (
          <a 
            key={post.id} 
            href={post.permalink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative group aspect-square overflow-hidden block bg-secondary/20"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={post.media_url} 
              alt="Instagram post from Golden Aura Events" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="flex items-center space-x-2 text-white">
                <Heart size={20} className="fill-current" />
                <span className="font-sans font-semibold">{post.like_count}</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="bg-black text-white text-center py-6">
        <p className="font-sans text-sm text-white/50">
          &copy; {new Date().getFullYear()} Golden Aura Photography. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
