"use client";

import Image from "next/image";
import Link from "next/link";

interface Album {
  _id: string;
  couplesNames: string;
  location: string;
  eventType: string;
  coverPhotoUrl: string;
}

export default function GalleryGrid({ initialAlbums = [] }: { initialAlbums: Album[] }) {
  // Use the 4 most recent albums for this section
  const recentAlbums = initialAlbums.slice(0, 4);

  return (
    <section className="w-full py-24 px-4 md:px-8 lg:px-12 bg-secondary/30">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-4">
            Recent Work
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
            A look at some of the beautiful moments we've had the pleasure of capturing recently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-8">
          {recentAlbums.map((album) => (
            <Link href={`/photography/${album._id}`} key={album._id} className="flex flex-col group cursor-pointer">
              <div className="relative w-full aspect-[4/5] mb-6 overflow-hidden rounded-xl shadow-sm bg-secondary/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={album.coverPhotoUrl}
                  alt={`${album.couplesNames} at ${album.location}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="text-center">
                <h3 className="font-sans text-base font-medium tracking-widest text-foreground uppercase">
                  {album.couplesNames}
                </h3>
                <p className="font-sans text-sm text-muted-foreground mt-1 uppercase tracking-wider">
                  {album.location}
                </p>
              </div>
            </Link>
          ))}
        </div>
        
        {recentAlbums.length === 0 && (
          <div className="text-center py-10">
            <p className="text-muted-foreground font-sans">New stories are coming soon.</p>
          </div>
        )}

        <div className="mt-16 text-center">
          <Link 
            href="/photography"
            className="inline-block border border-foreground/20 hover:border-foreground text-foreground px-8 py-3 rounded-full font-sans text-sm tracking-wide uppercase transition-colors"
          >
            View Full Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
