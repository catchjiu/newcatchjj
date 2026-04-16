import Link from "next/link";
import { Check } from "lucide-react";
import type { MembershipPlan } from "@prisma/client";

const FALLBACK_PLANS = [
  {
    id: 1,
    name: "Starter",
    nameZh: "入門方案",
    price: 2500,
    currency: "TWD",
    duration: 1,
    classCredits: 8,
    description: "Perfect for beginners trying BJJ",
    features: ["8 classes per month", "Access to Fundamentals", "Locker access", "Community events"],
    popular: false,
  },
  {
    id: 2,
    name: "Unlimited",
    nameZh: "無限方案",
    price: 3800,
    currency: "TWD",
    duration: 1,
    classCredits: 0,
    description: "Train as much as you want",
    features: ["Unlimited classes", "All class types", "Locker access", "Competition team access", "Open mat included"],
    popular: true,
  },
  {
    id: 3,
    name: "Family",
    nameZh: "家庭方案",
    price: 6500,
    currency: "TWD",
    duration: 1,
    classCredits: 0,
    description: "Train together as a family",
    features: ["2 members unlimited", "Kids classes included", "Family locker", "Priority booking", "Discounted 1-on-1 sessions"],
    popular: false,
  },
];

interface PricingSectionProps {
  plans: MembershipPlan[];
}

export function PricingSection({ plans }: PricingSectionProps) {
  const displayPlans = FALLBACK_PLANS;

  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Membership
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your training goals. All plans include access to our welcoming community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {displayPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 border-2 transition-all ${
                plan.popular
                  ? "border-purple-500 bg-white shadow-xl shadow-purple-100 scale-105"
                  : "border-gray-200 bg-white hover:border-purple-300 hover:shadow-md"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-bold rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h3>
                <p className="text-gray-500 text-sm">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-gray-900">
                    {Number(plan.price).toLocaleString()}
                  </span>
                  <span className="text-gray-500 text-sm mb-1">{plan.currency} / month</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature: string) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-gray-700">
                    <Check
                      className={`h-4 w-4 shrink-0 ${plan.popular ? "text-purple-600" : "text-green-500"}`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/#trial"
                className={`block w-full text-center px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.popular
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-md"
                    : "border-2 border-gray-200 text-gray-700 hover:border-purple-400 hover:text-purple-600"
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-10">
          All prices in TWD. No hidden fees. Cancel anytime.{" "}
          <Link href="/#contact" className="text-purple-600 hover:underline">
            Contact us
          </Link>{" "}
          for corporate or student discounts.
        </p>
      </div>
    </section>
  );
}
