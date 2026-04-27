import FilmsClient from "@/components/FilmsClient";
import { Metadata } from "next";
import connectToDatabase from "@/lib/mongodb";
import Film from "@/lib/models/Film";

export const metadata: Metadata = {
  title: "Films | Golden Aura Photography",
  description: "True to life films that capture unbridled feelings.",
};

async function getFilms() {
  try {
    await connectToDatabase();
    const films = await Film.find({}).sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(films));
  } catch (error) {
    console.error("Failed to fetch films:", error);
    return [];
  }
}

export default async function FilmsPage() {
  const films = await getFilms();
  return <FilmsClient initialFilms={films} />;
}
