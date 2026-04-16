import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

interface Member {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  beltColor: string | null;
  createdAt: Date;
  activeMembership: { membershipType: string; status: string } | null;
}

export function RecentMembers({ members }: { members: Member[] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Members</CardTitle>
        <Link href="/admin/members" className="text-sm text-purple-600 font-medium hover:underline">
          View all →
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        <ul className="divide-y divide-gray-50">
          {members.map((m) => (
            <li key={m.id} className="flex items-center gap-4 px-6 py-3">
              <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-sm shrink-0">
                {m.firstName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">
                  {m.firstName} {m.lastName}
                </p>
                <p className="text-xs text-gray-500 truncate">{m.email}</p>
              </div>
              <div className="text-right">
                <Badge variant="belt" belt={m.beltColor ?? "white"} className="capitalize text-xs">
                  {m.beltColor ?? "white"}
                </Badge>
                <p className="text-xs text-gray-400 mt-1">{formatDate(m.createdAt)}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
