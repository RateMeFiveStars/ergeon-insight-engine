import { Calculator, Search, Hammer, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: Calculator,
    step: "01",
    title: "Instant Estimate",
    description: "Get a quote in under 2 minutes. Published price ranges with no hidden fees.",
    highlight: "60 seconds",
  },
  {
    icon: Search,
    step: "02",
    title: "Site Check",
    description: "Our fence specialists visit your property to finalize the perfect design.",
    highlight: "Free visit",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Same-Day Installation",
    description: "Our skilled crew handles everything from permits to cleanup.",
    highlight: "8 hours or less",
  },
  {
    icon: Shield,
    step: "04",
    title: "Warranty & Follow-up",
    description: "Backed by our lifetime warranty. We follow up for complete satisfaction.",
    highlight: "Lifetime coverage",
  },
];

export const HowItWorks = () => {
  return (
    <section className="section-padding bg-wood-pattern relative overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-wood-stain/95" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            <span className="w-8 h-px bg-primary" />
            Our Simple Process
            <span className="w-8 h-px bg-primary" />
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-nav-foreground mb-4">
            From Quote to Fence in <span className="text-primary">4 Easy Steps</span>
          </h2>
          <p className="text-nav-foreground/70 text-lg max-w-2xl mx-auto">
            Getting your dream fence is easier than you think. Our streamlined
            process ensures a smooth experience from estimate to installation.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative group">
              {/* Connector Line - Desktop Only */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full">
                  <div className="h-0.5 bg-gradient-to-r from-primary/60 via-primary/40 to-transparent" />
                  <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                </div>
              )}

              {/* Card */}
              <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-primary/30 hover:bg-white/10 transition-all duration-300 h-full">
                {/* Step Number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30">
                  {step.step}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary/30 transition-colors">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-nav-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-nav-foreground/70 text-sm leading-relaxed mb-4">
                  {step.description}
                </p>
                
                {/* Highlight Badge */}
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  {step.highlight}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Button className="h-14 px-8 bg-primary hover:bg-primary-dark text-primary-foreground font-semibold text-lg rounded-xl shadow-xl shadow-primary/30">
            <Calculator className="w-5 h-5 mr-2" />
            Start Your Free Quote
          </Button>
          <p className="text-nav-foreground/50 text-sm mt-3">
            No obligation · Get your estimate in under 2 minutes
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
