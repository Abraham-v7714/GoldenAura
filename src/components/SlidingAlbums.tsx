"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

interface Album {
  _id: string;
  couplesNames: string;
  location: string;
  eventType: string;
  coverPhotoUrl: string;
}

export default function SlidingAlbums({ initialAlbums = [] }: { initialAlbums: Album[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Use all albums for the horizontal slider
  const albums = initialAlbums;

  return (
    <section ref={containerRef} className="py-24 bg-background overflow-hidden relative">
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-4xl md:text-5xl font-heading text-foreground mb-4">Featured Stories</h2>
        <p className="text-muted-foreground font-sans max-w-xl">
          Dive into our curated collection of love stories, captured with passion and luminous light.
        </p>
      </div>
      
      <div className="w-full pl-4 md:pl-[max(1rem,(100vw-80rem)/2)] pb-12 flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-6">
        {albums.map((album) => (
          <Link href={`/photography/${album._id}`} key={album._id} className="block shrink-0 snap-center">
            <motion.div 
              className="relative w-[300px] h-[400px] md:w-[450px] md:h-[600px] overflow-hidden rounded-xl shadow-2xl group cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <motion.img
                src={album.coverPhotoUrl}
                alt={album.couplesNames}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8 transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                <motion.h3 
                  className="text-white font-heading text-2xl md:text-3xl font-semibold mb-2"
                >
                  {album.couplesNames}
                </motion.h3>
                <p className="text-white/80 font-sans text-sm md:text-base opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100">
                  {album.location} — {album.eventType}
                </p>
              </div>
            </motion.div>
          </Link>
        ))}
        
        {albums.length === 0 && (
          <div className="flex items-center justify-center min-w-[300px] h-[400px] bg-secondary/20 rounded-xl border-2 border-dashed border-border">
            <p className="text-muted-foreground font-sans px-8 text-center">New featured stories are being curated.</p>
          </div>
        )}
      </div>
      
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
