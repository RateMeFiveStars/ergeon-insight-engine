import { Shield, Award, Clock, Users, Wrench, Leaf } from "lucide-react";
import whyChooseUsImg from "@/assets/why-choose-us.jpg";

const features = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Full liability coverage and WSIB compliance for your peace of mind.",
  },
  {
    icon: Award,
    title: "15+ Years Experience",
    description: "Our fence specialists have hands-on experience building wood fences across Toronto & GTA.",
  },
  {
    icon: Clock,
    title: "Same-Day Installation",
    description: "Fast install within 8 hours or less. Minimal disruption to your routine.",
  },
  {
    icon: Users,
    title: "Instant Pricing",
    description: "Get an estimate in under 2 minutes via our online estimator. No hidden fees.",
  },
  {
    icon: Wrench,
    title: "Lifetime Warranty",
    description: "Comprehensive coverage on workmanship. We stand behind our work.",
  },
  {
    icon: Leaf,
    title: "Wood-Only Specialists",
    description: "We focus exclusively on wood fencing, gates, and professional staining.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={whyChooseUsImg}
                alt="Professional fence installation team"
                className="w-full h-[500px] object-cover"
              />
              {/* Stats Overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary">8hrs</div>
                    <div className="text-sm text-muted-foreground">Fast Install</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">4.8★</div>
                    <div className="text-sm text-muted-foreground">Avg Rating</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">15+</div>
                    <div className="text-sm text-muted-foreground">Years Exp</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          </div>

          {/* Right - Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              The Standard in Quality Fencing
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              We help homeowners feel confident about their fencing decisions through 
              transparent pricing, clear timelines, and dependable workmanship. 
              From installation to finishing, we maintain top-level craftsmanship.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;