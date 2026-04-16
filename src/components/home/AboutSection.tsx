import { CheckCircle } from "lucide-react";

const FEATURES = [
  "Professional coaches with competition experience",
  "Classes for all levels: Beginner to Advanced",
  "Kids, adult, and women-only programs",
  "Modern facilities with changing rooms",
  "Flexible membership plans",
  "Active competition team",
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl aspect-square flex items-center justify-center">
                <div className="text-center text-white p-6">
                  <div className="text-5xl font-extrabold">10+</div>
                  <div className="text-purple-100 text-sm mt-1">Years Training</div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl aspect-square flex items-center justify-center mt-8">
                <div className="text-center p-6">
                  <div className="text-5xl font-extrabold text-gray-900">500+</div>
                  <div className="text-gray-500 text-sm mt-1">Students Trained</div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl aspect-square flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="text-5xl font-extrabold text-gray-900">50+</div>
                  <div className="text-gray-500 text-sm mt-1">Competition Wins</div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl aspect-square flex items-center justify-center mt-8">
                <div className="text-center text-white p-6">
                  <div className="text-5xl font-extrabold">5</div>
                  <div className="text-blue-100 text-sm mt-1">Expert Coaches</div>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-purple-600 font-semibold text-sm uppercase tracking-wider mb-3">
              About CatchJJ
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
              More Than Just Martial Arts —{" "}
              <span className="text-gradient">A Community</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              CatchJJ was founded with a single mission: to make world-class Brazilian Jiu-Jitsu
              accessible to everyone in Taiwan. Whether you&apos;re a complete beginner or an
              experienced competitor, our doors are open.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We believe BJJ goes beyond the mat. It builds confidence, discipline, and lifelong
              friendships. Our academy fosters a supportive environment where students of all ages
              and backgrounds can thrive.
            </p>

            <ul className="space-y-3">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="h-5 w-5 text-purple-600 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
