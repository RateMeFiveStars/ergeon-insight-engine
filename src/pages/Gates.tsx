import { Link } from "react-router-dom";
import { ArrowRight, Check, Star, Shield, Users, Ruler } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import woodGateImg from "@/assets/gates/wood-gate.jpg";
import drivewayGateImg from "@/assets/gates/driveway-gate.jpg";
import customGateImg from "@/assets/gates/custom-gate.jpg";

const gateTypes = [
  {
    title: "Wood Gates",
    slug: "wood",
    description: "Custom wood gates designed to match your fence style perfectly. Available in single and double configurations for pedestrian access.",
    image: woodGateImg,
    price: "From $300",
    features: ["Matches fence style", "Single or double", "Various widths", "Latch included"],
    specs: ["Width: 3-6 ft", "Height: Match fence", "Hardware: Included"],
  },
  {
    title: "Driveway Gates",
    slug: "driveway",
    description: "Grand entrance gates for your driveway. Manual or automated options available. Make a statement while adding security.",
    image: drivewayGateImg,
    price: "From $600",
    features: ["Wide openings", "Manual or automated", "Security features", "Heavy-duty hardware"],
    specs: ["Width: 10-16 ft", "Height: 4-8 ft", "Options: Manual/Auto"],
  },
  {
    title: "Custom Gates",
    slug: "custom",
    description: "Unique designs tailored to your specifications. From arched tops to decorative patterns, we bring your vision to life.",
    image: customGateImg,
    price: "Custom Quote",
    features: ["Unique designs", "Any size", "Decorative options", "Premium materials"],
    specs: ["Size: Custom", "Design: Your choice", "Materials: Premium"],
  },
];

const addOns = [
  { name: "Self-closing hinges", price: "+$75" },
  { name: "Magnetic latch", price: "+$50" },
  { name: "Keyed lock", price: "+$100" },
  { name: "Double gate kit", price: "+$150" },
  { name: "Decorative hardware", price: "+$100-200" },
  { name: "Automation system", price: "+$800-2000" },
];

const Gates = () => {
  return (
    <PageLayout>
      <PageHero
        title="Wood Gates for Your Fence"
        subtitle="Gates & Access"
        description="Complete your fence with a matching wood gate. From simple pedestrian gates to grand driveway entrances, we craft gates that combine beauty with functionality."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gates" },
        ]}
      />

      {/* Gate Types */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Gate Options
            </h2>
            <p className="text-muted-foreground text-lg">
              Every gate is custom-built to match your fence style and meet your access needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {gateTypes.map((gate) => (
              <Link
                key={gate.slug}
                to={`/gates/${gate.slug}`}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-xl transition-all"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={gate.image}
                    alt={gate.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary text-primary-foreground font-semibold px-4 py-2 rounded-full text-sm">
                      {gate.price}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {gate.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {gate.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-4">
                    {gate.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary" />
                        <span className="text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Specs */}
                  <div className="pt-4 border-t border-border">
                    <div className="flex flex-wrap gap-2">
                      {gate.specs.map((spec) => (
                        <span key={spec} className="bg-secondary text-xs px-2 py-1 rounded">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center text-primary font-semibold mt-4 group-hover:gap-2 transition-all">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Add-Ons */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
                Customize Your Gate
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Gate Add-Ons & Upgrades
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Enhance your gate with premium hardware and features. 
                All add-ons are professionally installed.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {addOns.map((addon) => (
                  <div key={addon.name} className="flex items-center justify-between bg-card p-4 rounded-lg border border-border">
                    <span className="font-medium text-foreground">{addon.name}</span>
                    <span className="text-primary font-semibold">{addon.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card rounded-2xl p-8 border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Ruler className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Custom Sizing</h3>
                  <p className="text-muted-foreground">Built to your exact specifications</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-foreground">Gate height matches your fence</span>
                    <p className="text-sm text-muted-foreground">Seamless integration with existing fence</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-foreground">Any width available</span>
                    <p className="text-sm text-muted-foreground">From 3ft pedestrian to 16ft+ driveway gates</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-foreground">Same materials as fence</span>
                    <p className="text-sm text-muted-foreground">Matching wood species and stain</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-sell */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Need a Fence Too?</h3>
                <p className="text-muted-foreground text-sm">Bundle your fence and gate for the best value</p>
              </div>
            </div>
            <Link
              to="/wood-fences"
              className="text-primary font-semibold hover:underline flex items-center gap-1"
            >
              View Wood Fence Options
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Add a Gate?"
        description="Get your free quote - gates can be added to new or existing fences"
      />
    </PageLayout>
  );
};

export default Gates;
