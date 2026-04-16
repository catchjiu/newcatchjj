import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminStatsCards } from "@/components/admin/AdminStatsCards";
import { RecentMembers } from "@/components/admin/RecentMembers";
import { RecentTrials } from "@/components/admin/RecentTrials";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin Dashboard" };

async function getAdminStats() {
  const [totalMembers, activeMembers, totalTrials, todayBookings, revenue] = await Promise.all([
    prisma.user.count({ where: { role: { in: ["member", "competitor", "parent"] } } }),
    prisma.activeMembership.count({ where: { status: "active", isFrozen: false } }),
    prisma.trialMember.count(),
    prisma.booking.count({
      where: {
        bookingDate: { gte: new Date(new Date().setHours(0, 0, 0, 0)) },
        status: "confirmed",
      },
    }),
    prisma.paymentHistory.aggregate({
      _sum: { paymentAmount: true },
      where: {
        paymentDate: {
          gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        },
        paymentStatus: "paid",
      },
    }),
  ]);

  return {
    totalMembers,
    activeMembers,
    totalTrials,
    todayBookings,
    monthlyRevenue: Number(revenue._sum.paymentAmount ?? 0),
  };
}

async function getRecentData() {
  const [recentMembers, recentTrials] = await Promise.all([
    prisma.user.findMany({
      where: { role: { in: ["member", "competitor"] } },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        beltColor: true,
        createdAt: true,
        activeMembership: { select: { membershipType: true, status: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.trialMember.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return { recentMembers, recentTrials };
}

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const role = (session.user as { role: string }).role;
  if (!["admin", "editor"].includes(role)) redirect("/dashboard");

  const [stats, recent] = await Promise.all([getAdminStats(), getRecentData()]);

  return (
    <AdminShell>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of academy operations.</p>
      </div>
      <AdminStatsCards stats={stats} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <RecentMembers members={recent.recentMembers} />
        <RecentTrials trials={recent.recentTrials} />
      </div>
    </AdminShell>
  );
}
