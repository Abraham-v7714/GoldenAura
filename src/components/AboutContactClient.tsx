"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/**
 * Client-side component for the About & Contact page.
 * Handles the inquiry form and redirects to WhatsApp.
 */
export default function AboutContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // The number provided for WhatsApp integration
    const phoneNumber = "918428799171";
    
    // Constructing the message with form details
    const message = `Hello Golden Aura! I'd like to make an inquiry.

*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone}
*Dream Destination:* ${destination}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 px-4 sm:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* About Us Section */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-6xl font-heading text-foreground">Our Story</h1>
            <p className="text-muted-foreground font-sans text-lg leading-relaxed">
              We are visual storytellers. Since 2014, Golden Aura Photography has been driven by a singular passion: 
              to capture the unbridled feelings and raw emotions of your most significant moments.
            </p>
            <p className="text-muted-foreground font-sans text-lg leading-relaxed">
              Our aesthetic is rooted in luminous light, minimalist compositions, and a deep appreciation for the 
              intimate connections that make your love story unique. We believe in creating art that feels true to life, 
              yet undeniably cinematic.
            </p>
            <div className="pt-8">
              <img 
                src="https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=2070&auto=format&fit=crop" 
                alt="Our Team" 
                className="rounded-xl shadow-2xl w-full h-64 object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>

          {/* Contact Form Section */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-secondary/50 p-8 md:p-12 rounded-3xl border border-border/50 shadow-xl"
          >
            <h2 className="text-3xl font-heading text-foreground mb-8">Tell Us Your Dream</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-sans text-foreground mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-sans text-foreground mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="jane@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-sans text-foreground mb-2">Phone</label>
                <input 
                  type="tel" 
                  id="phone" 
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="+91 00000 00000"
                />
              </div>
              <div>
                <label htmlFor="destination" className="block text-sm font-sans text-foreground mb-2">Dream Destination</label>
                <input 
                  type="text" 
                  id="destination" 
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Lake Como, Italy"
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans tracking-wide py-4 rounded-lg uppercase transition-colors shadow-lg"
              >
                Send Inquiry
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
