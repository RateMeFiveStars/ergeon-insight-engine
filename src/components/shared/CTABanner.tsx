import { Link } from "react-router-dom";
import { Phone, Calculator, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CTABannerProps {
  title?: string;
  description?: string;
  variant?: "primary" | "secondary";
}

export const CTABanner = ({
  title = "Ready to Get Started?",
  description = "Get your free quote in under 2 minutes",
  variant = "primary",
}: CTABannerProps) => {
  if (variant === "secondary") {
    return (
      <section className="py-12 bg-secondary border-y border-border">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{title}</h3>
              <p className="text-muted-foreground">{description}</p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="tel:+16474174805"
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                647-417-4805
              </a>
              <Link to="/get-quote">
                <Button className="bg-primary hover:bg-primary-dark text-primary-foreground font-semibold">
                  <Calculator className="w-4 h-4 mr-2" />
                  Free Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-primary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-light/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-dark/30 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
              {title}
            </h3>
            <p className="text-primary-foreground/80">{description}</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link to="/get-quote">
              <Button
                size="lg"
                className="bg-background text-foreground hover:bg-secondary font-semibold"
              >
                <Calculator className="w-5 h-5 mr-2" />
                Get Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <a
              href="tel:+16474174805"
              className="flex items-center gap-3 text-primary-foreground font-semibold"
            >
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              647-417-4805
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
