import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";

const serviceAreas = [
  { name: "Toronto", projects: 156, href: "/service-areas/toronto" },
  { name: "Mississauga", projects: 89, href: "/service-areas/mississauga" },
  { name: "North York", projects: 124, href: "/service-areas/north-york" },
  { name: "Markham", projects: 67, href: "/service-areas/markham" },
  { name: "Vaughan", projects: 78, href: "/service-areas/vaughan" },
  { name: "Scarborough", projects: 92, href: "/service-areas/scarborough" },
];

export const ServiceAreasSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
              Service Areas
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Serving the Greater Toronto Area
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              From downtown Toronto to the surrounding suburbs, our fence specialists have 
              15+ years of experience building quality wood fences across the GTA. Find your area below.
            </p>

            {/* Areas Grid */}
            <div className="grid grid-cols-2 gap-4">
              {serviceAreas.map((area) => (
                <Link
                  key={area.name}
                  to={area.href}
                  className="group flex items-center justify-between p-4 bg-secondary rounded-lg hover:bg-primary/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {area.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {area.projects} projects
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>

            {/* View All */}
            <div className="mt-6">
              <Link
                to="/service-areas"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                View All Service Areas
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Right - Real Map */}
          <div className="relative">
            <div className="bg-secondary rounded-2xl p-4 shadow-lg">
              {/* Embedded Google Map */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d369356.05457925855!2d-79.76556899999999!3d43.7181557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4cb90d7c63ba5%3A0x323555502ab4c477!2sToronto%2C%20ON%2C%20Canada!5e0!3m2!1sen!2sus!4v1704067200000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                  title="Standard Fencing Service Areas - Greater Toronto Area"
                />
                
                {/* Overlay Badge */}
                <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                  <span className="font-semibold text-foreground text-sm">GTA Coverage Area</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-4 text-center">
                <div className="p-3 bg-background rounded-lg">
                  <div className="text-2xl font-bold text-primary">50+</div>
                  <div className="text-xs text-muted-foreground">Cities Served</div>
                </div>
                <div className="p-3 bg-background rounded-lg">
                  <div className="text-2xl font-bold text-primary">10,000+</div>
                  <div className="text-xs text-muted-foreground">Fences Installed</div>
                </div>
                <div className="p-3 bg-background rounded-lg">
                  <div className="text-2xl font-bold text-primary">100km</div>
                  <div className="text-xs text-muted-foreground">Service Radius</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreasSection;