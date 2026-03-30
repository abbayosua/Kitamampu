import { list } from "@vercel/blob";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { blobs } = await list();
    return NextResponse.json({ files: blobs });
  } catch {
    return NextResponse.json({ error: "Failed to list files" }, { status: 500 });
  }
}
