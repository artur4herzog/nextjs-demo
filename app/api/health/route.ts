import { NextResponse } from "next/server";

// Health check endpoint for Coolify (configure as the container health check path).
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ status: "ok", uptime: process.uptime() });
}
