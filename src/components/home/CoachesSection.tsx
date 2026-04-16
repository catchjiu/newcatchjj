const COACHES = [
  {
    name: "Head Coach",
    title: "Black Belt 2nd Degree",
    bio: "Competitor and instructor with international championship experience.",
    specialty: "Competition & Advanced Technique",
  },
  {
    name: "Coach",
    title: "Black Belt",
    bio: "Specializes in fundamentals and helping beginners build a solid foundation.",
    specialty: "Fundamentals & Kids Program",
  },
  {
    name: "Coach",
    title: "Purple Belt",
    bio: "Focuses on No-Gi grappling and submission wrestling.",
    specialty: "No-Gi & Wrestling",
  },
];

export function CoachesSection() {
  return (
    <section id="coaches" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Our Team
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Expert <span className="text-gradient">Coaches</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Learn from world-class instructors who combine competitive experience with a passion for teaching.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COACHES.map((coach, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1 group"
            >
              {/* Avatar placeholder */}
              <div className="h-56 bg-gradient-to-br from-purple-500 to-blue-600 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-white text-4xl font-bold">
                    {coach.name[0]}
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="px-2 py-1 bg-white/20 text-white text-xs font-medium rounded-full backdrop-blur-sm">
                    {coach.title}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{coach.name}</h3>
                <p className="text-purple-600 text-sm font-medium mb-3">{coach.specialty}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{coach.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
