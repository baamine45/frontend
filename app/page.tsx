import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import StoresSection from "@/components/sections/StoresSection";
import AdminHomeSection from "@/components/sections/AdminHomeSection";
import LocationSection from "@/components/sections/LocationSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import CategoriesSection from "@/components/sections/CategoriesSection";
import OffersSection from "@/components/sections/OffersSection";
import PaymentSection from "@/components/sections/PaymentSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import SupportSection from "@/components/sections/SupportSection";
import CTAFinalSection from "@/components/sections/CTAFinalSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AdminHomeSection />
        <StoresSection />
        <LocationSection />
        <HowItWorksSection />
        <CategoriesSection />
        <OffersSection />
        <PaymentSection />
        <TestimonialsSection />
        <SupportSection />
        <CTAFinalSection />
      </main>
      <Footer />
    </>
  );
}
