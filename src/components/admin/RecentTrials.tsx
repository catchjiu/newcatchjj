import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";
import type { TrialMember } from "@prisma/client";

export function RecentTrials({ trials }: { trials: TrialMember[] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Trial Requests</CardTitle>
        <Link href="/admin/trials" className="text-sm text-purple-600 font-medium hover:underline">
          View all →
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        {trials.length === 0 ? (
          <p className="px-6 py-4 text-sm text-gray-500">No trial requests yet.</p>
        ) : (
          <ul className="divide-y divide-gray-50">
            {trials.map((t) => (
              <li key={t.id} className="flex items-center gap-4 px-6 py-3">
                <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">
                  {t.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.email ?? t.phone ?? "No contact"}</p>
                </div>
                <div className="text-right">
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      t.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {t.status}
                  </span>
                  <p className="text-xs text-gray-400 mt-1">{formatDate(t.createdAt)}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
