import { Phone, ArrowRight, Calculator, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CTASection = () => {
  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-light/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-dark/30 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-primary-foreground/20">
            <Clock className="w-4 h-4 text-primary-foreground" />
            <span className="text-primary-foreground/90 text-sm font-medium">
              Free quotes · Response in 24 hours
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your Property?
          </h2>
          <p className="text-primary-foreground/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Get your free, no-obligation quote in under 2 minutes. Our fence experts are ready
            to help you find the perfect solution for your home.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-secondary font-semibold px-8 py-6 text-lg h-auto group"
            >
              <Calculator className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Get Free Quote
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <a
              href="tel:+16474174805"
              className="inline-flex items-center gap-3 text-primary-foreground font-semibold hover:text-primary-foreground/80 transition-colors group"
            >
              <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-sm text-primary-foreground/70">Call Us Now</div>
                <div className="text-xl">647-417-4805</div>
              </div>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 text-primary-foreground/70 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary-foreground/50" />
              Free Estimates
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary-foreground/50" />
              No Obligation
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary-foreground/50" />
              Lifetime Warranty
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
