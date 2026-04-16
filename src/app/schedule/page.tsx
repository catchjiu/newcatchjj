import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { WeeklySchedule } from "@/components/schedule/WeeklySchedule";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Class Schedule" };

async function getScheduleData(userId: number) {
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const [classes, userBookings, membership] = await Promise.all([
    prisma.class.findMany({ where: { isActive: true }, orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }] }),
    prisma.booking.findMany({
      where: {
        userId,
        status: "confirmed",
        bookingDate: { gte: weekStart, lte: weekEnd },
      },
    }),
    prisma.activeMembership.findUnique({ where: { userId } }),
  ]);

  return { classes, userBookings, membership };
}

export default async function SchedulePage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const userId = parseInt(session.user.id);
  const { classes, userBookings, membership } = await getScheduleData(userId);

  return (
    <DashboardShell>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Class Schedule</h1>
        <p className="text-gray-500 mt-1">Book your classes for the week.</p>
      </div>
      <WeeklySchedule
        classes={classes}
        userBookings={userBookings}
        membership={membership}
        userId={userId}
      />
    </DashboardShell>
  );
}
