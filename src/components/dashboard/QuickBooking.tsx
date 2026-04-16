"use client";

import { useState } from "react";
import { Clock, Users } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { Class } from "@prisma/client";

interface QuickBookingProps {
  todayClasses: Class[];
  userId: number;
}

export function QuickBooking({ todayClasses, userId }: QuickBookingProps) {
  const [loading, setLoading] = useState<number | null>(null);
  const [booked, setBooked] = useState<Set<number>>(new Set());
  const [error, setError] = useState<Record<number, string>>({});

  const today = new Date().toISOString().split("T")[0];

  const handleBook = async (classId: number) => {
    setLoading(classId);
    setError({});
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId, bookingDate: today, action: "book" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Booking failed");
      setBooked((prev) => new Set([...prev, classId]));
    } catch (e: unknown) {
      setError((prev) => ({
        ...prev,
        [classId]: e instanceof Error ? e.message : "Failed to book",
      }));
    } finally {
      setLoading(null);
    }
  };

  const handleCancel = async (classId: number) => {
    setLoading(classId);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId, bookingDate: today, action: "cancel" }),
      });
      if (!res.ok) throw new Error("Cancel failed");
      setBooked((prev) => {
        const next = new Set(prev);
        next.delete(classId);
        return next;
      });
    } catch {
      // silently handle
    } finally {
      setLoading(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today&apos;s Classes</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {todayClasses.length === 0 ? (
          <div className="px-6 pb-6 py-6 text-center text-gray-500 text-sm">
            No classes scheduled for today.
          </div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {todayClasses.map((cls) => (
              <li key={cls.id} className="flex items-center gap-4 px-6 py-4">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">{cls.name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3" />
                      {cls.startTime} – {cls.endTime}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Users className="h-3 w-3" />
                      {cls.capacity} spots
                    </span>
                  </div>
                  {error[cls.id] && (
                    <p className="mt-1 text-xs text-red-600">{error[cls.id]}</p>
                  )}
                </div>
                {booked.has(cls.id) ? (
                  <Button
                    variant="outline"
                    size="sm"
                    loading={loading === cls.id}
                    onClick={() => handleCancel(cls.id)}
                    className="border-red-200 text-red-600 hover:bg-red-50"
                  >
                    Cancel
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    loading={loading === cls.id}
                    onClick={() => handleBook(cls.id)}
                  >
                    Book
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
