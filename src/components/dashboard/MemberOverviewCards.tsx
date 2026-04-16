import { Calendar, CreditCard, Award, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import type { User, ActiveMembership, MembershipPlan } from "@prisma/client";

interface Props {
  user: User;
  membership: (ActiveMembership & { plan: MembershipPlan | null }) | null;
}

export function MemberOverviewCards({ user, membership }: Props) {
  const membershipStatus = membership?.isFrozen
    ? "frozen"
    : membership?.status === "active"
    ? "active"
    : membership
    ? "inactive"
    : "none";

  const statusLabel = {
    active: { label: "Active", variant: "success" as const },
    frozen: { label: "Frozen", variant: "info" as const },
    inactive: { label: "Inactive", variant: "warning" as const },
    none: { label: "No Membership", variant: "danger" as const },
  }[membershipStatus];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Membership */}
      <Card>
        <CardContent className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
            <CreditCard className="h-6 w-6 text-purple-600" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-gray-500 mb-0.5">Membership</p>
            <p className="font-semibold text-gray-900 text-sm truncate">
              {membership?.membershipType ?? "None"}
            </p>
            <Badge variant={statusLabel.variant} className="mt-1">
              {statusLabel.label}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Class credits */}
      <Card>
        <CardContent className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
            <Calendar className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-0.5">Class Credits</p>
            <p className="text-2xl font-bold text-gray-900">
              {membership?.classCredits ?? 0}
            </p>
            <p className="text-xs text-gray-400">remaining this month</p>
          </div>
        </CardContent>
      </Card>

      {/* Belt */}
      <Card>
        <CardContent className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
            <Award className="h-6 w-6 text-amber-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-0.5">Belt Rank</p>
            <p className="font-semibold text-gray-900 capitalize">
              {user.beltColor ?? "White"} Belt
            </p>
            <p className="text-xs text-gray-400">{user.stripes} stripe{user.stripes !== 1 ? "s" : ""}</p>
          </div>
        </CardContent>
      </Card>

      {/* Next payment */}
      <Card>
        <CardContent className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-0.5">Next Payment</p>
            <p className="font-semibold text-gray-900 text-sm">
              {membership?.paymentDueDate
                ? formatDate(membership.paymentDueDate)
                : "N/A"}
            </p>
            {membership?.paymentAmount && (
              <p className="text-xs text-gray-400">
                TWD {Number(membership.paymentAmount).toLocaleString()}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
