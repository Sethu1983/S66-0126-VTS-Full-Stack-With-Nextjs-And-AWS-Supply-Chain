import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  // TODO: Implement get single artwork logic
  return NextResponse.json({ message: `Get artwork with id ${params.id}` });
}
