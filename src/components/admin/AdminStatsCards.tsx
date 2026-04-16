import { Users, Calendar, UserPlus, TrendingUp, Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";

interface Stats {
  totalMembers: number;
  activeMembers: number;
  totalTrials: number;
  todayBookings: number;
  monthlyRevenue: number;
}

export function AdminStatsCards({ stats }: { stats: Stats }) {
  const cards = [
    {
      label: "Total Members",
      value: stats.totalMembers.toLocaleString(),
      icon: Users,
      color: "bg-purple-100 text-purple-600",
      change: null,
    },
    {
      label: "Active Members",
      value: stats.activeMembers.toLocaleString(),
      icon: Activity,
      color: "bg-green-100 text-green-600",
      change: null,
    },
    {
      label: "Trial Requests",
      value: stats.totalTrials.toLocaleString(),
      icon: UserPlus,
      color: "bg-blue-100 text-blue-600",
      change: null,
    },
    {
      label: "Today's Bookings",
      value: stats.todayBookings.toLocaleString(),
      icon: Calendar,
      color: "bg-amber-100 text-amber-600",
      change: null,
    },
    {
      label: "Monthly Revenue",
      value: `TWD ${stats.monthlyRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: "bg-emerald-100 text-emerald-600",
      change: null,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <Card key={label}>
          <CardContent className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-0.5">{label}</p>
              <p className="text-xl font-bold text-gray-900">{value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
