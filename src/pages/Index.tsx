import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ProcessBanner from "@/components/sections/ProcessBanner";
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
        {/* Hero: Value prop + CTA + Trust signals above fold */}
        <HeroSection />
        
        {/* Process Banner: 4-step mini preview */}
        <ProcessBanner />
        
        {/* Wood Fence Styles: Primary service showcase */}
        <WoodFenceStyles />
        
        {/* Gates: Secondary service / Upsell */}
        <GatesSection />
        
        {/* Why Choose Us: Differentiators */}
        <WhyChooseUs />
        
        {/* License & Warranty: Risk reversal / Trust */}
        <LicenseWarrantySection />
        
        {/* Reviews: Social proof */}
        <ReviewsSection />
        
        {/* Service Areas: Local SEO / Trust */}
        <ServiceAreasSection />
        
        {/* Recent Projects: Portfolio proof */}
        <RecentProjects />
        
        {/* How It Works: Full process explanation */}
        <HowItWorks />
        
        {/* Education Preview: SEO content teaser */}
        <EducationPreview />
        
        {/* Final CTA: Conversion push */}
        <CTASection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
};

export default Index;
