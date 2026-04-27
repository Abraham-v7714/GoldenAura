"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface Film {
  _id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl?: string;
}

function VideoTile({ film }: { film: Film }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) observer.unobserve(videoRef.current);
    };
  }, []);

  return (
    <div className="relative group rounded-2xl overflow-hidden shadow-2xl aspect-video bg-black ring-1 ring-white/10">
      <video
        ref={videoRef}
        src={film.videoUrl}
        poster={film.thumbnailUrl}
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="text-white font-heading text-2xl md:text-3xl lg:text-4xl font-semibold mb-2 drop-shadow-lg">
          {film.title}
        </h3>
        <p className="text-white/70 font-sans text-sm md:text-base lg:text-lg max-w-xl line-clamp-2">
          {film.description}
        </p>
      </div>
    </div>
  );
}

export default function FilmsClient({ initialFilms = [] }: { initialFilms: Film[] }) {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24 px-4 sm:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl lg:text-7xl font-heading mb-8 text-foreground"
          >
            True to Life Films
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg md:text-xl font-sans leading-relaxed"
          >
            We don't just record events; we capture unbridled feelings. Our cinematic approach ensures every glance, every tear, and every smile is preserved with the emotional weight it deserves.
          </motion.p>
        </div>

        {/* Film Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-12">
          {initialFilms.map((film) => (
            <VideoTile key={film._id} film={film} />
          ))}
          
          {initialFilms.length === 0 && (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-border rounded-2xl">
              <p className="text-muted-foreground font-sans text-lg">Our cinematic journey is being uploaded. Check back soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
