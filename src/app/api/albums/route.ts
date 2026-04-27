import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Album from "@/lib/models/Album";

export async function GET() {
  try {
    await connectToDatabase();
    const albums = await Album.find({}).sort({ createdAt: -1 });
    return NextResponse.json(albums, { status: 200 });
  } catch (error) {
    console.error("GET /api/albums error:", error);
    return NextResponse.json({ error: "Failed to fetch albums" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { couplesNames, location, eventType, coverPhotoUrl, photosUrls } = body;

    if (!couplesNames || !location || !eventType || !coverPhotoUrl) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await connectToDatabase();
    const newAlbum = await Album.create({
      couplesNames,
      location,
      eventType,
      coverPhotoUrl,
      photosUrls: photosUrls || [],
    });

    return NextResponse.json(newAlbum, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/albums error:", error);
    return NextResponse.json(
      { error: "Failed to create album", details: error.message }, 
      { status: 500 }
    );
  }
}
