import { Link } from "react-router-dom";
import { ChevronRight, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  showCTA?: boolean;
  backgroundImage?: string;
}

export const PageHero = ({
  title,
  subtitle,
  description,
  breadcrumbs,
  showCTA = true,
  backgroundImage,
}: PageHeroProps) => {
  return (
    <section className="relative py-16 md:py-24 bg-wood-pattern overflow-hidden">
      {/* Background Image */}
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      <div className="absolute inset-0 bg-wood-stain/95" />

      <div className="container-custom relative z-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm mb-6">
          {breadcrumbs.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              {index > 0 && <ChevronRight className="w-4 h-4 text-nav-foreground/40" />}
              {item.href ? (
                <Link
                  to={item.href}
                  className="text-nav-foreground/70 hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-primary font-medium">{item.label}</span>
              )}
            </div>
          ))}
        </nav>

        <div className="max-w-3xl">
          {subtitle && (
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-3 block">
              {subtitle}
            </span>
          )}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-nav-foreground mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-nav-foreground/70 text-lg mb-6 max-w-2xl">
              {description}
            </p>
          )}
          {showCTA && (
            <Link to="/get-quote">
              <Button className="bg-primary hover:bg-primary-dark text-primary-foreground font-semibold px-6 h-12">
                <Calculator className="w-5 h-5 mr-2" />
                Get Free Quote
              </Button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
