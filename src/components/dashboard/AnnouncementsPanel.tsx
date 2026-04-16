import { Megaphone } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";
import type { Announcement } from "@prisma/client";

export function AnnouncementsPanel({ announcements }: { announcements: Announcement[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Megaphone className="h-4 w-4 text-purple-600" />
          Announcements
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {announcements.length === 0 ? (
          <div className="px-6 pb-6 py-4 text-sm text-gray-500 text-center">
            No new announcements.
          </div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {announcements.map((a) => (
              <li key={a.id} className="px-6 py-4">
                <p className="font-medium text-gray-900 text-sm mb-1">{a.title}</p>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">{a.content}</p>
                <p className="text-xs text-gray-400 mt-2">{formatDate(a.createdAt)}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
