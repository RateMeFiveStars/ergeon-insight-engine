import { Calculator, Search, Hammer, Shield, ArrowRight } from "lucide-react";

const steps = [
  { icon: Calculator, label: "Instant Estimate", time: "2 min" },
  { icon: Search, label: "Site Check", time: "Free" },
  { icon: Hammer, label: "Installation", time: "8 hrs" },
  { icon: Shield, label: "Warranty", time: "Lifetime" },
];

export const ProcessBanner = () => {
  return (
    <section className="bg-secondary border-y border-border">
      <div className="container-custom py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Label */}
          <div className="text-center md:text-left">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Our Process
            </span>
            <h3 className="text-lg font-bold text-foreground">
              4 Simple Steps to Your New Fence
            </h3>
          </div>

          {/* Steps */}
          <div className="flex items-center gap-2 md:gap-4 flex-wrap justify-center">
            {steps.map((step, index) => (
              <div key={step.label} className="flex items-center">
                <div className="flex items-center gap-2 bg-background rounded-full px-4 py-2 border border-border">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <step.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-semibold text-foreground leading-tight">
                      {step.label}
                    </div>
                    <div className="text-[10px] text-primary font-medium">
                      {step.time}
                    </div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-muted-foreground mx-1 hidden sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessBanner;
