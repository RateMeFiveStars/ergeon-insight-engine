import { Calculator, MessageSquare, Hammer, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Calculator,
    step: "01",
    title: "Instant Estimate",
    description: "Get a quote in under 60 seconds using our online estimator. Published price ranges with no hidden fees.",
  },
  {
    icon: MessageSquare,
    step: "02",
    title: "Site Check",
    description: "Our fence specialists will visit your property, discuss your needs, and finalize the perfect fence design.",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Same-Day Installation",
    description: "Our skilled crew handles everything from permits to cleanup. Fast install within 8 hours or less.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Warranty & Follow-up",
    description: "Backed by our lifetime warranty. We follow up to ensure your complete satisfaction.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="section-padding bg-wood-pattern relative overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-wood-stain/95" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-nav-foreground mb-4">
            How It Works
          </h2>
          <p className="text-nav-foreground/70 text-lg">
            Getting your dream fence is easier than you think. Our streamlined
            process ensures a smooth experience from start to finish.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary to-primary/20" />
              )}

              <div className="relative text-center">
                {/* Step Number */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-6xl font-bold text-primary/10">
                  {step.step}
                </div>

                {/* Icon */}
                <div className="relative z-10 w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/30">
                  <step.icon className="w-10 h-10 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-nav-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-nav-foreground/70 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;