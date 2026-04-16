import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { CoachesSection } from "@/components/home/CoachesSection";
import { ScheduleSection } from "@/components/home/ScheduleSection";
import { PricingSection } from "@/components/home/PricingSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { TrialSection } from "@/components/home/TrialSection";
import { prisma } from "@/lib/prisma";

async function getPublicData() {
  try {
    const plans = await prisma.membershipPlan.findMany({
      where: { isActive: true },
      orderBy: { price: "asc" },
    });
    return { plans };
  } catch {
    return { plans: [] };
  }
}

export default async function HomePage() {
  const { plans } = await getPublicData();

  return (
    <>
      <Header />
      <main className="pt-16">
        <HeroSection />
        <AboutSection />
        <CoachesSection />
        <ScheduleSection />
        <PricingSection plans={plans} />
        <TestimonialsSection />
        <FaqSection />
        <TrialSection />
      </main>
      <Footer />
    </>
  );
}
