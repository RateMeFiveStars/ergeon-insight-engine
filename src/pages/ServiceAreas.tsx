import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Star, CheckCircle } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";

const cities = [
  { name: "Toronto", slug: "toronto", projects: 156, featured: true },
  { name: "Mississauga", slug: "mississauga", projects: 89, featured: true },
  { name: "North York", slug: "north-york", projects: 124, featured: true },
  { name: "Markham", slug: "markham", projects: 67, featured: true },
  { name: "Vaughan", slug: "vaughan", projects: 78, featured: true },
  { name: "Scarborough", slug: "scarborough", projects: 92, featured: true },
  { name: "Brampton", slug: "brampton", projects: 45 },
  { name: "Richmond Hill", slug: "richmond-hill", projects: 38 },
  { name: "Oakville", slug: "oakville", projects: 32 },
  { name: "Burlington", slug: "burlington", projects: 28 },
  { name: "Ajax", slug: "ajax", projects: 24 },
  { name: "Pickering", slug: "pickering", projects: 21 },
  { name: "Whitby", slug: "whitby", projects: 18 },
  { name: "Oshawa", slug: "oshawa", projects: 15 },
  { name: "Milton", slug: "milton", projects: 12 },
  { name: "Newmarket", slug: "newmarket", projects: 14 },
  { name: "Aurora", slug: "aurora", projects: 11 },
  { name: "Stouffville", slug: "stouffville", projects: 9 },
];

const stats = [
  { value: "50+", label: "Cities Served" },
  { value: "1,000+", label: "Fences Installed" },
  { value: "100km", label: "Service Radius" },
  { value: "15+", label: "Years Experience" },
];

const ServiceAreas = () => {
  const featuredCities = cities.filter((c) => c.featured);
  const otherCities = cities.filter((c) => !c.featured);

  return (
    <PageLayout>
      <PageHero
        title="Wood Fence Installation Across the GTA"
        subtitle="Service Areas"
        description="From downtown Toronto to the surrounding suburbs, our fence specialists serve the entire Greater Toronto Area with professional wood fence installation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas" },
        ]}
      />

      {/* Stats */}
      <section className="py-10 bg-primary/5 border-b border-border">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map + Featured Cities */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map */}
            <div className="bg-secondary rounded-2xl overflow-hidden">
              <div className="relative aspect-[4/3]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d369356.05457925855!2d-79.76556899999999!3d43.7181557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4cb90d7c63ba5%3A0x323555502ab4c477!2sToronto%2C%20ON%2C%20Canada!5e0!3m2!1sen!2sus!4v1704067200000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                  title="GTA Service Area Map"
                />
                <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                  <span className="font-semibold text-foreground text-sm">GTA Coverage</span>
                </div>
              </div>
            </div>

            {/* Featured Cities */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Featured Service Areas
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {featuredCities.map((city) => (
                  <Link
                    key={city.slug}
                    to={`/service-areas/${city.slug}`}
                    className="group flex items-center justify-between p-4 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {city.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {city.projects} projects
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Cities */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            All Service Areas
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {cities.map((city) => (
              <Link
                key={city.slug}
                to={`/service-areas/${city.slug}`}
                className="group p-4 bg-card rounded-lg border border-border hover:border-primary/30 hover:shadow-md transition-all text-center"
              >
                <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {city.name}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {city.projects} projects
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Local */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Why Choose a Local Fence Contractor?
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="p-6 bg-card rounded-xl border border-border">
                <CheckCircle className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-2">Local Knowledge</h3>
                <p className="text-sm text-muted-foreground">
                  We know GTA bylaws, permit requirements, and weather conditions
                </p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border">
                <Star className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-2">Reputation</h3>
                <p className="text-sm text-muted-foreground">
                  100+ 5-star reviews from your neighbors across the GTA
                </p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border">
                <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-2">Fast Response</h3>
                <p className="text-sm text-muted-foreground">
                  Quick site visits and same-day installation available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Serving Your Neighborhood"
        description="Get a free quote for wood fence installation in your area"
      />
    </PageLayout>
  );
};

export default ServiceAreas;
