import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Star, Shield, Clock, Award, Calculator, Hammer, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

import banner1 from "@/assets/hero/banner-1.jpg";
import banner2 from "@/assets/hero/banner-2.jpg";
import banner3 from "@/assets/hero/banner-3.jpg";

const heroSlides = [
  {
    id: 1,
    image: banner1,
    persona: "Family Safety",
    tagline: "Safe for Kids & Pets",
    description: "Create a secure backyard sanctuary for your loved ones",
  },
  {
    id: 2,
    image: banner2,
    persona: "New Homeowners",
    tagline: "Perfect First Fence",
    description: "Start your homeownership journey with quality fencing",
  },
  {
    id: 3,
    image: banner3,
    persona: "Design Lovers",
    tagline: "Modern & Beautiful",
    description: "Elevate your property with stunning custom designs",
  },
];

const trustBadges = [
  {
    icon: Star,
    value: "4.8",
    label: "Google Rating",
    subLabel: "100+ Reviews",
  },
  {
    icon: Clock,
    value: "8hrs",
    label: "Fast Install",
    subLabel: "Same-Day",
  },
  {
    icon: Award,
    value: "15+",
    label: "Years Exp",
    subLabel: "Since 2021",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Insured",
    subLabel: "Lifetime Warranty",
  },
];

const processSteps = [
  { icon: Calculator, label: "Instant Estimate", step: "1" },
  { icon: CheckCircle, label: "Site Check", step: "2" },
  { icon: Hammer, label: "Installation", step: "3" },
  { icon: Shield, label: "Warranty", step: "4" },
];

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleSlideChange((currentSlide + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleSlideChange = (index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  const nextSlide = () => handleSlideChange((currentSlide + 1) % heroSlides.length);
  const prevSlide = () => handleSlideChange((currentSlide - 1 + heroSlides.length) % heroSlides.length);

  return (
    <section className="relative min-h-[100svh] flex flex-col overflow-hidden">
      {/* Slider Background with Ken Burns Effect */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <div
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[6000ms] ease-out ${
              index === currentSlide ? "scale-105" : "scale-100"
            }`}
            style={{
              backgroundImage: `url('${slide.image}')`,
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_hsl(var(--wood-stain)/0.6)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-wood-stain/50 via-transparent to-wood-stain/95" />
        </div>
      ))}

      {/* Top Header Space */}
      <div className="flex-shrink-0 h-20 md:h-24" />

      {/* Main Content Area - Vertically Centered */}
      <div className="flex-1 flex items-center relative z-20">
        <div className="container-custom w-full">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
            {/* Left - Main Hero Content */}
            <div className="lg:max-w-xl">
              {/* Rating Badge - Trust Signal Above Fold */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full pl-1.5 pr-4 py-1.5 border border-white/20 mb-6">
                <div className="flex items-center gap-0.5 bg-primary rounded-full px-2.5 py-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-primary-foreground fill-primary-foreground" />
                  ))}
                </div>
                <span className="text-white font-medium text-sm">4.8/5 from 100+ reviews</span>
              </div>

              {/* Headline - Clear Value Prop */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-4">
                Toronto's Wood Fence
                <br />
                <span className="text-primary">Specialists</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 font-medium mb-3">
                Privacy · Curb Appeal · Durability
              </p>
              
              {/* Key Benefits */}
              <ul className="text-base text-white/80 mb-8 space-y-1">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  Transparent pricing · No hidden fees
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  Same-day installation · 8 hours or less
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  Lifetime warranty on workmanship
                </li>
              </ul>
              
              {/* CTA Hierarchy - Primary: Get Quote, Secondary: Call */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/get-quote">
                  <Button className="h-14 px-8 bg-primary hover:bg-primary-dark text-primary-foreground font-semibold text-lg rounded-xl shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300 group w-full sm:w-auto">
                    <Calculator className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    Get Instant Quote
                  </Button>
                </Link>
                <a
                  href="tel:+16474174805"
                  className="h-14 px-6 bg-white/10 backdrop-blur-sm border border-white/25 rounded-xl flex items-center justify-center gap-3 text-white hover:bg-white/20 transition-all group"
                >
                  <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
                    </svg>
                  </div>
                  <span className="font-semibold">647-417-4805</span>
                </a>
              </div>

              {/* Response Time Badge */}
              <div className="mt-4 inline-flex items-center gap-2 text-white/60 text-sm">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Quotes in under 2 minutes · Response in 24h
              </div>
            </div>

            {/* Right - Process Steps Card (Desktop) */}
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl max-w-sm">
                <h3 className="text-lg font-bold text-white mb-5 text-center">
                  Our Simple 4-Step Process
                </h3>
                
                {/* Process Steps */}
                <div className="space-y-3">
                  {processSteps.map((step, index) => (
                    <div key={step.label} className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                          <step.icon className="w-6 h-6 text-primary" />
                        </div>
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                          {step.step}
                        </span>
                      </div>
                      <div className="flex-1">
                        <span className="text-white font-medium">{step.label}</span>
                      </div>
                      {index < processSteps.length - 1 && (
                        <div className="w-px h-4 bg-white/20 absolute left-6 translate-y-full" />
                      )}
                    </div>
                  ))}
                </div>

                {/* Mini CTA */}
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-white/70 text-sm text-center mb-3">
                    Get your estimate in under 2 minutes
                  </p>
                  <Button className="w-full h-12 bg-primary hover:bg-primary-dark text-primary-foreground font-semibold rounded-xl">
                    Start Free Quote
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Process Steps - Visible on Mobile */}
      <div className="lg:hidden relative z-20 px-4 mb-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/15">
          <div className="grid grid-cols-4 gap-2">
            {processSteps.map((step) => (
              <div key={step.label} className="text-center">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-1.5 relative">
                  <step.icon className="w-5 h-5 text-primary" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center text-[8px] text-white font-bold">
                    {step.step}
                  </span>
                </div>
                <span className="text-white/80 text-[10px] font-medium leading-tight block">
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Trust Bar */}
      <div className="relative z-20 pb-6 md:pb-10 pt-4">
        <div className="container-custom">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 px-4 md:px-6 py-4 md:py-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-10 h-10 md:w-11 md:h-11 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <badge.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-lg md:text-xl font-bold text-white leading-none">{badge.value}</div>
                    <div className="text-white/60 text-[10px] md:text-xs mt-0.5">{badge.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slide Navigation - Centered Bottom */}
      <div className="absolute bottom-[100px] md:bottom-[140px] left-1/2 -translate-x-1/2 z-30 flex items-center gap-4">
        <button
          onClick={prevSlide}
          disabled={isTransitioning}
          className="group"
          aria-label="Previous slide"
        >
          <div className="w-9 h-9 md:w-10 md:h-10 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center text-white border border-white/25 group-hover:bg-primary group-hover:border-primary group-hover:scale-110 transition-all duration-300">
            <ChevronLeft className="w-4 h-4" />
          </div>
        </button>
        
        <div className="flex items-center gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleSlideChange(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? "bg-primary w-8" 
                  : "bg-white/30 w-2 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        
        <button
          onClick={nextSlide}
          disabled={isTransitioning}
          className="group"
          aria-label="Next slide"
        >
          <div className="w-9 h-9 md:w-10 md:h-10 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center text-white border border-white/25 group-hover:bg-primary group-hover:border-primary group-hover:scale-110 transition-all duration-300">
            <ChevronRight className="w-4 h-4" />
          </div>
        </button>
      </div>

      {/* Custom CSS for progress animation */}
      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
