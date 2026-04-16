import { Calendar, Clock } from "lucide-react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { formatDate, DAYS_OF_WEEK } from "@/lib/utils";
import type { Booking, Class } from "@prisma/client";

type BookingWithClass = Booking & { class: Class };

export function UpcomingBookings({ bookings }: { bookings: BookingWithClass[] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Upcoming Classes</CardTitle>
        <Link href="/schedule" className="text-sm text-purple-600 font-medium hover:underline">
          Book more →
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        {bookings.length === 0 ? (
          <div className="px-6 pb-6 text-center py-8">
            <Calendar className="h-10 w-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No upcoming bookings</p>
            <Link
              href="/schedule"
              className="mt-3 inline-block text-sm text-purple-600 font-medium hover:underline"
            >
              Book a class
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {bookings.map((booking) => (
              <li key={booking.id} className="flex items-center gap-4 px-6 py-4">
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex flex-col items-center justify-center shrink-0">
                  <span className="text-xs font-medium text-purple-600">
                    {new Date(booking.bookingDate).toLocaleDateString("en", { month: "short" })}
                  </span>
                  <span className="text-lg font-bold text-purple-700 leading-none">
                    {new Date(booking.bookingDate).getDate()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{booking.class.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Clock className="h-3 w-3 text-gray-400" />
                    <span className="text-xs text-gray-500">
                      {booking.class.startTime} – {booking.class.endTime}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 bg-green-100 text-green-700 rounded-full capitalize">
                  {booking.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
