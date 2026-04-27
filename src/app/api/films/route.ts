import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Film from "@/lib/models/Film";

export async function GET() {
  try {
    await connectToDatabase();
    const films = await Film.find({}).sort({ createdAt: -1 });
    return NextResponse.json(films, { status: 200 });
  } catch (error) {
    console.error("GET /api/films error:", error);
    return NextResponse.json({ error: "Failed to fetch films" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, videoUrl, thumbnailUrl } = body;

    if (!title || !description || !videoUrl) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await connectToDatabase();
    const newFilm = await Film.create({
      title,
      description,
      videoUrl,
      thumbnailUrl,
    });

    return NextResponse.json(newFilm, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/films error:", error);
    return NextResponse.json(
      { error: "Failed to create film", details: error.message },
      { status: 500 }
    );
  }
}
