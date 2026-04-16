import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const bookingSchema = z.object({
  classId: z.number(),
  bookingDate: z.string(),
  action: z.enum(["book", "cancel"]),
});

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = parseInt(session.user.id);
  const { searchParams } = new URL(req.url);
  const from = searchParams.get("from") ?? new Date().toISOString().split("T")[0];
  const to = searchParams.get("to");

  const bookings = await prisma.booking.findMany({
    where: {
      userId,
      bookingDate: {
        gte: new Date(from),
        ...(to && { lte: new Date(to) }),
      },
    },
    include: { class: true },
    orderBy: { bookingDate: "asc" },
  });

  return NextResponse.json(bookings);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = parseInt(session.user.id);

  try {
    const body = await req.json();
    const { classId, bookingDate, action } = bookingSchema.parse(body);
    const date = new Date(bookingDate);

    if (action === "cancel") {
      await prisma.booking.updateMany({
        where: { userId, classId, bookingDate: date },
        data: { status: "cancelled" },
      });
      return NextResponse.json({ success: true, action: "cancelled" });
    }

    // Check existing
    const existing = await prisma.booking.findUnique({
      where: { userId_classId_bookingDate: { userId, classId, bookingDate: date } },
    });
    if (existing) {
      if (existing.status === "confirmed") {
        return NextResponse.json({ error: "Already booked for this class." }, { status: 409 });
      }
      // Re-activate cancelled booking
      const updated = await prisma.booking.update({
        where: { id: existing.id },
        data: { status: "confirmed" },
      });
      return NextResponse.json({ success: true, booking: updated });
    }

    // Check capacity
    const cls = await prisma.class.findUnique({ where: { id: classId } });
    if (!cls) return NextResponse.json({ error: "Class not found" }, { status: 404 });

    const confirmedCount = await prisma.booking.count({
      where: { classId, bookingDate: date, status: "confirmed" },
    });

    if (confirmedCount >= cls.capacity) {
      // Add to waitlist
      await prisma.waitlist.upsert({
        where: { userId_classId_bookingDate: { userId, classId, bookingDate: date } },
        update: {},
        create: { userId, classId, bookingDate: date },
      });
      return NextResponse.json({ success: true, action: "waitlisted" });
    }

    // Check membership credits if class-credit plan
    const membership = await prisma.activeMembership.findUnique({ where: { userId } });
    if (!membership || membership.status !== "active" || membership.isFrozen) {
      return NextResponse.json({ error: "Active membership required to book classes." }, { status: 403 });
    }
    if (
      membership.membershipType.toLowerCase().includes("class") &&
      membership.classCredits <= 0
    ) {
      return NextResponse.json({ error: "No class credits remaining." }, { status: 403 });
    }

    const booking = await prisma.booking.create({
      data: { userId, classId, bookingDate: date, status: "confirmed" },
    });

    // Deduct class credit if applicable
    if (membership.membershipType.toLowerCase().includes("class")) {
      await prisma.activeMembership.update({
        where: { userId },
        data: { classCredits: { decrement: 1 } },
      });
    }

    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.issues[0].message }, { status: 400 });
    }
    console.error("Booking error:", e);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
