"use client";

import { use } from "react";
import { motion } from "framer-motion";
import portfolioData from "@/data/portfolio.json";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const story = portfolioData.stories.find(s => s.slug === resolvedParams.slug);

  if (!story) {
    return <div className="min-h-screen flex items-center justify-center text-white">Story not found.</div>;
  }

  return (
    <main className="min-h-screen bg-background relative">
      <div className="absolute top-8 left-8 z-50">
        <Link href="/" className="text-white bg-black/30 p-2 rounded-full backdrop-blur-md hover:bg-black/50 transition-colors flex items-center justify-center">
          <ArrowLeft size={24} />
        </Link>
      </div>

      <div className="w-full h-[60vh] md:h-[80vh] relative">
        <motion.img
          layoutId={`album-cover-${story.id}`}
          src={story.coverImage}
          alt={story.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-0 left-0 p-8 md:p-16">
          <motion.h1 
            layoutId={`album-title-${story.id}`}
            className="text-white font-heading text-5xl md:text-7xl font-bold mb-4 drop-shadow-xl"
          >
            {story.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-white/90 font-sans text-xl drop-shadow-md"
          >
            {story.location}
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {story.images.map((img, idx) => (
            <div key={idx} className="relative aspect-[3/4] w-full overflow-hidden rounded-xl shadow-lg">
              <img src={img} alt={`${story.title} ${idx}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
