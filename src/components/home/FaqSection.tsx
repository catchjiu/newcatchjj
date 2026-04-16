"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Do I need any experience to start?",
    a: "Absolutely not! Our Fundamentals classes are designed for complete beginners. Everyone starts as a white belt and we welcome students of all fitness levels.",
  },
  {
    q: "What should I wear to my first class?",
    a: "For your free trial, comfortable workout clothes (shorts and a t-shirt) are fine. If you decide to join, a BJJ gi (kimono) will be required for gi classes. We can recommend where to purchase one.",
  },
  {
    q: "How long does it take to get a blue belt?",
    a: "On average, 1–2 years of consistent training. Progress depends on how often you train, your natural athleticism, and your dedication to drilling and rolling.",
  },
  {
    q: "Do you offer kids classes?",
    a: "Yes! We have a dedicated Kids BJJ program for ages 5–12. It focuses on basic technique, discipline, confidence, and fun in a safe environment.",
  },
  {
    q: "Can I cancel my membership anytime?",
    a: "Yes. We offer month-to-month memberships with no long-term contract. You can cancel or pause your membership with reasonable notice.",
  },
  {
    q: "Do you have a women-only class?",
    a: "Yes, we run a dedicated Women's Class on Saturdays. It's a great environment for women new to BJJ or those who prefer training with other women.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes! We offer a free trial class for new students. Just fill out the form on our website and we'll be in touch to book your session.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold text-sm uppercase tracking-wider mb-3">FAQ</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 text-purple-600 shrink-0 transition-transform duration-200",
                    openIndex === i && "rotate-180"
                  )}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
