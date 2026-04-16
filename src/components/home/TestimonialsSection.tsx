import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Alex C.",
    belt: "Blue Belt",
    text: "CatchJJ completely changed my life. The coaches are world-class and the community is incredibly welcoming. I went from zero martial arts experience to competing in 18 months.",
    rating: 5,
  },
  {
    name: "Sarah M.",
    belt: "White Belt",
    text: "As a woman starting BJJ, I was nervous. But the women's program here made me feel completely safe and supported. The coaches tailor the training perfectly.",
    rating: 5,
  },
  {
    name: "Wei-Lin H.",
    belt: "Purple Belt",
    text: "I've trained at academies across Asia and CatchJJ stands out for its technical depth and competitive spirit. Highly recommend for anyone serious about BJJ.",
    rating: 5,
  },
  {
    name: "David K.",
    belt: "Blue Belt",
    text: "My son started the kids program here at age 8. The improvement in his focus, confidence, and discipline has been remarkable. The coaches are patient and motivating.",
    rating: 5,
  },
  {
    name: "Jennifer L.",
    belt: "White Belt",
    text: "I lost 15kg training here in my first year. But more importantly, I gained confidence and made amazing friends. This place is genuinely life-changing.",
    rating: 5,
  },
  {
    name: "Marcus T.",
    belt: "Brown Belt",
    text: "The competition team here is serious. Great preparation methodology, supportive teammates, and coaches who actually care about your progress.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Testimonials
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our <span className="text-gradient">Members Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don&apos;t take our word for it — hear from the CatchJJ community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-purple-200 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.belt}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
