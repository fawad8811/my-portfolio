import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  // For now, just log to the server console
  console.log("New contact submission:", data);
  return NextResponse.json({ ok: true });
}

