"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DAYS_OF_WEEK } from "@/lib/utils";
import type { Class, Booking, ActiveMembership } from "@prisma/client";

interface WeeklyScheduleProps {
  classes: Class[];
  userBookings: Booking[];
  membership: ActiveMembership | null;
  userId: number;
}

export function WeeklySchedule({ classes, userBookings, membership, userId }: WeeklyScheduleProps) {
  const [currentWeek, setCurrentWeek] = useState(() => {
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() - today.getDay());
    return start;
  });
  const [bookings, setBookings] = useState<Record<string, "confirmed" | "waitlisted">>(() => {
    const map: Record<string, "confirmed" | "waitlisted"> = {};
    userBookings.forEach((b) => {
      const key = `${b.classId}-${b.bookingDate.toISOString().split("T")[0]}`;
      map[key] = b.status as "confirmed" | "waitlisted";
    });
    return map;
  });
  const [loading, setLoading] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(currentWeek);
    d.setDate(currentWeek.getDate() + i);
    return d;
  });

  const prevWeek = () => {
    const d = new Date(currentWeek);
    d.setDate(d.getDate() - 7);
    setCurrentWeek(d);
  };

  const nextWeek = () => {
    const d = new Date(currentWeek);
    d.setDate(d.getDate() + 7);
    setCurrentWeek(d);
  };

  const handleBook = async (classId: number, date: Date, action: "book" | "cancel") => {
    const dateStr = date.toISOString().split("T")[0];
    const key = `${classId}-${dateStr}`;
    setLoading(key);
    setErrors((prev) => ({ ...prev, [key]: "" }));

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId, bookingDate: dateStr, action }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");

      if (action === "cancel") {
        setBookings((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
      } else {
        setBookings((prev) => ({ ...prev, [key]: data.action === "waitlisted" ? "waitlisted" : "confirmed" }));
      }
    } catch (e: unknown) {
      setErrors((prev) => ({ ...prev, [key]: e instanceof Error ? e.message : "Error" }));
    } finally {
      setLoading(null);
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div>
      {/* Membership status banner */}
      {!membership && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800">
          You don&apos;t have an active membership. Please{" "}
          <a href="/#pricing" className="font-semibold underline">
            sign up for a plan
          </a>{" "}
          to book classes.
        </div>
      )}

      {/* Week navigation */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={prevWeek} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
          <ChevronLeft className="h-5 w-5 text-gray-600" />
        </button>
        <div className="text-center">
          <p className="font-semibold text-gray-900">
            {weekDays[0].toLocaleDateString("en", { month: "short", day: "numeric" })} –{" "}
            {weekDays[6].toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}
          </p>
        </div>
        <button onClick={nextWeek} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
          <ChevronRight className="h-5 w-5 text-gray-600" />
        </button>
      </div>

      {/* Schedule grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
        {weekDays.map((day) => {
          const dayClasses = classes.filter((c) => c.dayOfWeek === day.getDay());
          const isToday = day.getTime() === today.getTime();
          const isPast = day < today;

          return (
            <div
              key={day.toISOString()}
              className={`rounded-2xl p-4 border ${
                isToday ? "border-purple-300 bg-purple-50" : "border-gray-100 bg-white"
              }`}
            >
              <div className="mb-3">
                <p className={`text-xs font-semibold uppercase tracking-wider ${isToday ? "text-purple-600" : "text-gray-400"}`}>
                  {DAYS_OF_WEEK[day.getDay()].slice(0, 3)}
                </p>
                <p className={`text-2xl font-bold ${isToday ? "text-purple-700" : "text-gray-800"}`}>
                  {day.getDate()}
                </p>
              </div>

              {dayClasses.length === 0 ? (
                <p className="text-xs text-gray-300 text-center py-2">No classes</p>
              ) : (
                <div className="space-y-2">
                  {dayClasses.map((cls) => {
                    const dateStr = day.toISOString().split("T")[0];
                    const key = `${cls.id}-${dateStr}`;
                    const status = bookings[key];
                    const isLoading = loading === key;

                    return (
                      <div
                        key={cls.id}
                        className={`rounded-xl p-3 border text-xs ${
                          status === "confirmed"
                            ? "bg-green-50 border-green-200"
                            : status === "waitlisted"
                            ? "bg-yellow-50 border-yellow-200"
                            : "bg-gray-50 border-gray-100"
                        }`}
                      >
                        <p className="font-semibold text-gray-900 mb-1 truncate">{cls.name}</p>
                        <div className="flex items-center gap-1 text-gray-500 mb-2">
                          <Clock className="h-3 w-3" />
                          <span>{cls.startTime}</span>
                        </div>

                        {errors[key] && (
                          <p className="text-red-600 mb-1">{errors[key]}</p>
                        )}

                        {status === "confirmed" ? (
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1 text-green-600 font-medium">
                              <CheckCircle className="h-3 w-3" /> Booked
                            </span>
                            {!isPast && (
                              <button
                                onClick={() => handleBook(cls.id, day, "cancel")}
                                disabled={isLoading}
                                className="text-red-500 hover:underline text-xs"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        ) : status === "waitlisted" ? (
                          <span className="text-yellow-600 font-medium">Waitlisted</span>
                        ) : (
                          !isPast && (
                            <Button
                              size="sm"
                              className="w-full text-xs py-1"
                              loading={isLoading}
                              disabled={!membership || isLoading}
                              onClick={() => handleBook(cls.id, day, "book")}
                            >
                              Book
                            </Button>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
