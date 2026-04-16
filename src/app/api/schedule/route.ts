import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const classes = await prisma.class.findMany({
      where: { isActive: true },
      orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }],
    });
    return NextResponse.json(classes);
  } catch (e) {
    console.error("Schedule error:", e);
    return NextResponse.json({ error: "Failed to load schedule" }, { status: 500 });
  }
}
