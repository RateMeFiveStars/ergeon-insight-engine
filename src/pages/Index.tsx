import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import WoodFenceStyles from "@/components/sections/WoodFenceStyles";
import GatesSection from "@/components/sections/GatesSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import LicenseWarrantySection from "@/components/sections/LicenseWarrantySection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import ServiceAreasSection from "@/components/sections/ServiceAreasSection";
import RecentProjects from "@/components/sections/RecentProjects";
import HowItWorks from "@/components/sections/HowItWorks";
import EducationPreview from "@/components/sections/EducationPreview";
import CTASection from "@/components/sections/CTASection";
import FloatingActions from "@/components/FloatingActions";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <WoodFenceStyles />
        <GatesSection />
        <WhyChooseUs />
        <LicenseWarrantySection />
        <ReviewsSection />
        <ServiceAreasSection />
        <RecentProjects />
        <HowItWorks />
        <EducationPreview />
        <CTASection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
};

export default Index;