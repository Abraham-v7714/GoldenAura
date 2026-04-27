"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface IPhoto {
  publicId: string;
  url: string;
}

interface Album {
  _id: string;
  couplesNames: string;
  location: string;
  eventType: string;
  coverPhotoUrl: string;
  photosUrls: IPhoto[];
}

export default function PhotographyClient({ initialAlbums = [] }: { initialAlbums: Album[] }) {
  const [filter, setFilter] = useState("All");

  // Dynamically extract unique event types for the filter tabs
  const categories = useMemo(() => {
    const types = new Set(initialAlbums.map(a => a.eventType));
    return ["All", ...Array.from(types)];
  }, [initialAlbums]);

  const filteredAlbums = initialAlbums.filter(
    (album) => filter === "All" || album.eventType === filter
  );

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 px-4 sm:px-8">
      <div className="container mx-auto">
        <h1 className="text-5xl md:text-6xl font-heading text-center mb-12 text-foreground">Photography</h1>
        
        {/* Dynamic Filter Bar */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-sans text-sm tracking-widest uppercase transition-all ${
                filter === cat
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-secondary text-secondary-foreground hover:bg-primary/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style Grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredAlbums.map((album) => (
              <Link href={`/photography/${album._id}`} key={album._id} className="block group">
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="relative overflow-hidden rounded-xl shadow-md break-inside-avoid cursor-pointer"
                >
                  <img
                    src={album.coverPhotoUrl}
                    alt={album.couplesNames}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-4">
                    <h3 className="text-white font-heading text-2xl drop-shadow-md mb-2">{album.couplesNames}</h3>
                    <p className="text-white/80 font-sans text-sm uppercase tracking-widest">{album.location}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </AnimatePresence>
          {filteredAlbums.length === 0 && (
             <div className="col-span-full py-20 text-center">
               <p className="text-muted-foreground font-sans text-lg">No albums found.</p>
             </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
