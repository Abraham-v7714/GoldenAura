import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Album from "@/lib/models/Album";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectToDatabase();
    
    const album = await Album.findById(id);
    
    if (!album) {
      return NextResponse.json({ error: "Album not found" }, { status: 404 });
    }
    
    return NextResponse.json(album, { status: 200 });
  } catch (error) {
    console.error("GET /api/albums/[id] error:", error);
    return NextResponse.json({ error: "Failed to fetch album" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectToDatabase();
    
    const deletedAlbum = await Album.findByIdAndDelete(id);
    
    if (!deletedAlbum) {
      return NextResponse.json({ error: "Album not found" }, { status: 404 });
    }
    
    return NextResponse.json({ message: "Album deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/albums/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete album" }, { status: 500 });
  }
}
