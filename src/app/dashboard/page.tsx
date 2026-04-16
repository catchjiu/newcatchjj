import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MemberOverviewCards } from "@/components/dashboard/MemberOverviewCards";
import { UpcomingBookings } from "@/components/dashboard/UpcomingBookings";
import { AnnouncementsPanel } from "@/components/dashboard/AnnouncementsPanel";
import { QuickBooking } from "@/components/dashboard/QuickBooking";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

async function getDashboardData(userId: number) {
  const [user, announcements, upcomingBookings, todayClasses] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      include: { activeMembership: { include: { plan: true } } },
    }),
    prisma.announcement.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.booking.findMany({
      where: {
        userId,
        status: "confirmed",
        bookingDate: { gte: new Date() },
      },
      include: { class: true },
      orderBy: { bookingDate: "asc" },
      take: 5,
    }),
    prisma.class.findMany({
      where: {
        isActive: true,
        dayOfWeek: new Date().getDay(),
      },
      orderBy: { startTime: "asc" },
    }),
  ]);

  return { user, announcements, upcomingBookings, todayClasses };
}

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const userId = parseInt(session.user.id);
  const { user, announcements, upcomingBookings, todayClasses } = await getDashboardData(userId);

  if (!user) redirect("/login");

  return (
    <DashboardShell>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user.firstName}! 👋
        </h1>
        <p className="text-gray-500 mt-1">
          {formatDate(new Date())} — Here&apos;s your training overview.
        </p>
      </div>

      <MemberOverviewCards user={user} membership={user.activeMembership} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 space-y-6">
          <UpcomingBookings bookings={upcomingBookings} />
          <QuickBooking todayClasses={todayClasses} userId={userId} />
        </div>
        <div>
          <AnnouncementsPanel announcements={announcements} />
        </div>
      </div>
    </DashboardShell>
  );
}
