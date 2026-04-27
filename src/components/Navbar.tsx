"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Navbar component for Golden Aura Photography.
 * Features a sticky header, logo, desktop links, and a mobile menu.
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  // Close menu when a link is clicked
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "PHOTOGRAPHY", href: "/photography" },
    { name: "FILMS", href: "/films" },
    { name: "STORY & CONTACT", href: "/contact" },
  ];

  const instagramUrl = "https://www.instagram.com/goldenaura.events";

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center h-20">
          
          {/* Left Side: Logo */}
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              className="font-heading text-2xl md:text-3xl tracking-widest text-gray-900 hover:opacity-80 transition-opacity uppercase"
            >
              GOLDEN AURA
            </Link>
          </div>

          {/* Right Side: Desktop Links */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-sans text-[10px] tracking-[0.3em] text-gray-600 hover:text-gray-900 transition-colors relative group uppercase"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gray-900 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[10px] tracking-[0.3em] text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-1 group relative uppercase"
            >
              INSTAGRAM
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gray-900 transition-all duration-300 group-hover:w-full" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-900 p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col space-y-6 px-6 py-10 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="font-sans text-[11px] tracking-[0.3em] text-gray-600 hover:text-gray-900 transition-colors uppercase"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="font-sans text-[11px] tracking-[0.3em] text-gray-600 hover:text-gray-900 transition-colors flex items-center justify-center gap-2 uppercase"
              >
                INSTAGRAM
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
