import AboutContactClient from "@/components/AboutContactClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About & Contact | Golden Aura Photography",
  description: "Learn about our story and tell us your dream destination.",
};

export default function ContactPage() {
  return <AboutContactClient />;
}
