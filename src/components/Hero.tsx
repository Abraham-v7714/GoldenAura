"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="https://cdn.pixabay.com/video/2023/04/05/157657-815175893_large.mp4"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-white font-heading text-5xl md:text-7xl font-medium mb-6 tracking-tight drop-shadow-lg"
        >
          Celebrate Your Love
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="text-white/90 font-sans text-lg md:text-xl max-w-2xl mb-10 drop-shadow-md"
        >
          Beautiful, timeless photography for your wedding day.
        </motion.p>
        <Link href="/contact">
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-sans tracking-wide text-sm md:text-base uppercase transition-all duration-300 shadow-[0_0_20px_rgba(223,177,99,0.3)] hover:shadow-[0_0_30px_rgba(223,177,99,0.5)]"
          >
            Get in Touch
          </motion.button>
        </Link>
      </div>
    </section>
  );
}
