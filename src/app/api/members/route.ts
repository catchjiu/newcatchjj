import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const role = (session.user as { role: string }).role;
  if (!["admin", "coach"].includes(role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search") ?? "";
  const page = parseInt(searchParams.get("page") ?? "1");
  const limit = 20;

  const members = await prisma.user.findMany({
    where: {
      OR: search
        ? [
            { firstName: { contains: search } },
            { lastName: { contains: search } },
            { email: { contains: search } },
          ]
        : undefined,
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
      beltColor: true,
      stripes: true,
      isVerified: true,
      createdAt: true,
      activeMembership: {
        select: {
          membershipType: true,
          status: true,
          isFrozen: true,
          endDate: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * limit,
    take: limit,
  });

  const total = await prisma.user.count({
    where: {
      OR: search
        ? [
            { firstName: { contains: search } },
            { lastName: { contains: search } },
            { email: { contains: search } },
          ]
        : undefined,
    },
  });

  return NextResponse.json({ members, total, page, pages: Math.ceil(total / limit) });
}
