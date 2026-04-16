"use client";

import Link from "next/link";
import { ArrowRight, Play, Shield, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/Button";

const STATS = [
  { icon: Users, value: "500+", label: "Active Members", labelZh: "活躍會員" },
  { icon: Award, value: "50+", label: "Competition Wins", labelZh: "比賽冠軍" },
  { icon: Shield, value: "10+", label: "Years of Excellence", labelZh: "多年卓越" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden hero-bg">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-4000" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            Taiwan&apos;s Premier BJJ Academy
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
            Train. <span className="text-gradient">Grow.</span>
            <br />
            Compete.
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-lg">
            Join CatchJJ and discover the art of Brazilian Jiu-Jitsu. Expert coaching,
            a welcoming community, and world-class training — for all levels.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <Link href="/#trial">
              <Button size="lg" className="shadow-lg shadow-purple-200">
                Start Free Trial
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <button className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-gray-700 hover:text-purple-600 transition-colors">
              <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-gray-100">
                <Play className="h-4 w-4 text-purple-600 ml-0.5" />
              </span>
              Watch Video
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center mx-auto mb-2">
                  <Icon className="h-5 w-5 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual card stack */}
        <div className="relative hidden lg:block">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl rotate-3 opacity-20" />
          <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden aspect-[4/5]">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 to-blue-900/80 flex flex-col justify-end p-8">
              <span className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-medium rounded-full mb-3 backdrop-blur-sm w-fit">
                All Levels Welcome
              </span>
              <h3 className="text-3xl font-bold text-white mb-2">
                Begin Your Journey
              </h3>
              <p className="text-white/80 text-sm">
                From white belt to black belt, we guide every step of your martial arts journey.
              </p>
            </div>
            {/* Belt display */}
            <div className="absolute top-8 right-8 flex flex-col gap-2">
              {["white", "blue", "purple", "brown", "black"].map((belt) => (
                <div
                  key={belt}
                  className="w-8 h-2 rounded-full shadow-sm"
                  style={{ backgroundColor: belt === "white" ? "#e5e7eb" : belt }}
                />
              ))}
            </div>
          </div>

          {/* Floating card */}
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-gray-100">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="font-semibold text-gray-900 text-sm">Next class</div>
              <div className="text-xs text-gray-500">Mon, 7:00 PM — Fundamentals</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
