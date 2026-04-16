"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  age: z.string().min(1, "Age is required"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  lineId: z.string().optional(),
  language: z.enum(["en", "zh"]),
});

type TrialForm = z.infer<typeof schema>;

export function TrialSection() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TrialForm>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: TrialForm) => {
    setError("");
    try {
      const res = await fetch("/api/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
      reset();
    } catch {
      setError("Something went wrong. Please try again or contact us directly.");
    }
  };

  return (
    <section id="trial" className="py-24 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="text-white">
            <p className="text-purple-300 font-semibold text-sm uppercase tracking-wider mb-3">
              Free Trial
            </p>
            <h2 className="text-4xl font-bold mb-6">
              Your First Class Is On Us
            </h2>
            <p className="text-purple-100 text-lg leading-relaxed mb-8">
              Experience what CatchJJ is all about with a completely free trial class.
              No commitment, no pressure — just come train with us.
            </p>
            <ul className="space-y-4">
              {[
                "No experience necessary",
                "All ages welcome (5+)",
                "Equipment provided for trial",
                "Meet our coaches and members",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-purple-100">
                  <CheckCircle className="h-5 w-5 text-purple-300 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Received!</h3>
                <p className="text-gray-600">
                  We&apos;ll contact you within 24 hours to schedule your free trial class. We look
                  forward to meeting you on the mat!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm text-purple-600 hover:underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Book Your Free Trial</h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      {...register("name")}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Age *</label>
                      <input
                        {...register("age")}
                        type="number"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                        placeholder="Your age"
                      />
                      {errors.age && (
                        <p className="mt-1 text-xs text-red-600">{errors.age.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone *
                      </label>
                      <input
                        {...register("phone")}
                        type="tel"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                        placeholder="Phone number"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      LINE ID <span className="text-gray-400">(optional)</span>
                    </label>
                    <input
                      {...register("lineId")}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                      placeholder="LINE ID"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Language
                    </label>
                    <select
                      {...register("language")}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm bg-white"
                    >
                      <option value="en">English</option>
                      <option value="zh">中文</option>
                    </select>
                  </div>

                  {error && (
                    <div className="p-3 bg-red-50 text-red-700 text-sm rounded-xl border border-red-100">
                      {error}
                    </div>
                  )}

                  <Button type="submit" loading={isSubmitting} size="lg" className="w-full mt-2">
                    Book My Free Trial
                  </Button>

                  <p className="text-xs text-gray-400 text-center">
                    We respect your privacy. Your information will never be shared.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
