import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  // TODO: Implement add artwork logic (Artist only)
  return NextResponse.json({ message: 'Add artwork endpoint' });
}

export async function GET(req: NextRequest) {
  // TODO: Implement list all artworks logic
  return NextResponse.json({ message: 'List all artworks endpoint' });
}
