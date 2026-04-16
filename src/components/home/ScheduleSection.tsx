const SCHEDULE = [
  { day: "Monday", classes: [{ name: "Fundamentals", time: "7:00 PM – 8:30 PM", level: "All Levels" }, { name: "Advanced", time: "8:30 PM – 10:00 PM", level: "Blue Belt+" }] },
  { day: "Tuesday", classes: [{ name: "No-Gi", time: "7:00 PM – 8:30 PM", level: "All Levels" }] },
  { day: "Wednesday", classes: [{ name: "Fundamentals", time: "7:00 PM – 8:30 PM", level: "All Levels" }, { name: "Open Mat", time: "8:30 PM – 10:00 PM", level: "Members" }] },
  { day: "Thursday", classes: [{ name: "Kids BJJ", time: "5:30 PM – 6:30 PM", level: "Ages 5–12" }, { name: "Competition Prep", time: "7:00 PM – 8:30 PM", level: "Advanced" }] },
  { day: "Friday", classes: [{ name: "Fundamentals", time: "7:00 PM – 8:30 PM", level: "All Levels" }] },
  { day: "Saturday", classes: [{ name: "Open Mat", time: "10:00 AM – 12:00 PM", level: "Members" }, { name: "Women's Class", time: "1:00 PM – 2:30 PM", level: "Women Only" }] },
];

const LEVEL_COLORS: Record<string, string> = {
  "All Levels": "bg-green-100 text-green-700",
  "Blue Belt+": "bg-blue-100 text-blue-700",
  "Members": "bg-purple-100 text-purple-700",
  "Advanced": "bg-orange-100 text-orange-700",
  "Ages 5–12": "bg-yellow-100 text-yellow-700",
  "Women Only": "bg-pink-100 text-pink-700",
};

export function ScheduleSection() {
  return (
    <section id="schedule" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Class Schedule
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Train When It <span className="text-gradient">Works For You</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Multiple class times throughout the week to fit any schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCHEDULE.map(({ day, classes }) => (
            <div
              key={day}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-purple-200 transition-colors"
            >
              <h3 className="font-bold text-gray-900 text-lg mb-4 pb-3 border-b border-gray-200">
                {day}
              </h3>
              <div className="space-y-3">
                {classes.map((cls, i) => (
                  <div key={i} className="bg-white rounded-xl p-4 border border-gray-100">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="font-semibold text-gray-900 text-sm">{cls.name}</span>
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${LEVEL_COLORS[cls.level] ?? "bg-gray-100 text-gray-700"}`}
                      >
                        {cls.level}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">{cls.time}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="/schedule"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-purple-600 border-2 border-purple-600 rounded-xl hover:bg-purple-50 transition-colors"
          >
            View Full Schedule & Book a Class →
          </a>
        </div>
      </div>
    </section>
  );
}
