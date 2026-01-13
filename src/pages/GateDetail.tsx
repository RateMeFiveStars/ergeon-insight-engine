import { useParams, Link } from "react-router-dom";
import { ArrowRight, Check, Star, Shield, Clock, ArrowLeft, Ruler, Lock, Zap, Settings } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import { Button } from "@/components/ui/button";
import woodGateImg from "@/assets/gates/wood-gate.jpg";
import drivewayGateImg from "@/assets/gates/driveway-gate.jpg";
import customGateImg from "@/assets/gates/custom-gate.jpg";

const gateTypesData = {
  "wood": {
    title: "Wood Gates",
    subtitle: "Pedestrian & Garden Access",
    description: "Custom-crafted wood gates designed to match your fence style perfectly. From simple side-yard access to decorative garden gates, we build gates that combine functionality with beauty.",
    image: woodGateImg,
    price: "From $300",
    priceRange: "$300-600 installed",
    features: [
      { icon: Ruler, title: "Custom Sizing", desc: "3-6 ft width, any height" },
      { icon: Settings, title: "Matches Fence", desc: "Same style & materials" },
      { icon: Lock, title: "Hardware Included", desc: "Latch, hinges, stops" },
      { icon: Shield, title: "Heavy-Duty", desc: "Built to last" },
    ],
    specs: {
      width: "3-6 ft (custom available)",
      height: "Matches fence height",
      hardware: "Self-closing hinges, magnetic latch",
      frame: "Reinforced 2x4 frame",
      warranty: "Lifetime workmanship warranty",
    },
    options: [
      { name: "Single Gate (3-4 ft)", price: "$300-400" },
      { name: "Wide Single Gate (5-6 ft)", price: "$400-500" },
      { name: "Double Gate (6-8 ft total)", price: "$500-700" },
    ],
    addOns: [
      { name: "Self-closing hinges", price: "+$75" },
      { name: "Magnetic latch upgrade", price: "+$50" },
      { name: "Keyed lock", price: "+$100" },
      { name: "Decorative hardware", price: "+$100-200" },
    ],
    faqs: [
      {
        q: "Will the gate match my existing fence?",
        a: "Absolutely! We build all gates to match your fence style, materials, and finish exactly. If you have an existing fence, we'll match it as closely as possible."
      },
      {
        q: "Do gates include hardware?",
        a: "Yes, all gates include standard hardware: hinges, latch, and gate stop. Premium upgrades like self-closing hinges or keyed locks are available."
      },
      {
        q: "How wide should my gate be?",
        a: "For pedestrian access, 3-4 ft is standard. For lawn equipment, we recommend 5-6 ft. For vehicles, see our driveway gate options."
      }
    ],
    relatedTypes: ["driveway", "custom"],
  },
  "driveway": {
    title: "Driveway Gates",
    subtitle: "Grand Entrances",
    description: "Make a statement with a beautiful wood driveway gate. Available in swing or sliding configurations, with manual or automated operation. Enhance your home's curb appeal and security.",
    image: drivewayGateImg,
    price: "From $600",
    priceRange: "$600-3000+ installed",
    features: [
      { icon: Ruler, title: "Wide Openings", desc: "10-16+ ft spans" },
      { icon: Zap, title: "Automation Ready", desc: "Add openers anytime" },
      { icon: Lock, title: "Security", desc: "Lockable designs" },
      { icon: Shield, title: "Heavy-Duty", desc: "Built for vehicles" },
    ],
    specs: {
      width: "10-16+ ft (custom available)",
      height: "4-8 ft standard",
      operation: "Manual or automated",
      frame: "Heavy-duty steel-reinforced",
      warranty: "Lifetime workmanship warranty",
    },
    options: [
      { name: "Double Swing Gate (10-12 ft)", price: "$600-1200" },
      { name: "Double Swing Gate (14-16 ft)", price: "$1200-1800" },
      { name: "Single Swing Gate (10-12 ft)", price: "$500-900" },
      { name: "Sliding Gate", price: "$1500-3000+" },
    ],
    addOns: [
      { name: "Gate automation system", price: "+$800-2000" },
      { name: "Intercom/video system", price: "+$500-1500" },
      { name: "Solar power kit", price: "+$300-600" },
      { name: "Keypad entry", price: "+$200-400" },
    ],
    faqs: [
      {
        q: "Swing or sliding gate - which is better?",
        a: "Swing gates are more affordable and simpler, but need clear space to open. Sliding gates are ideal for sloped driveways or limited space, but cost more."
      },
      {
        q: "Can I add automation later?",
        a: "Yes! We build all driveway gates automation-ready. You can add an opener anytime without modifications."
      },
      {
        q: "How long does driveway gate installation take?",
        a: "Manual gates typically take 1 day. Automated systems may require 2 days for proper setup and testing."
      }
    ],
    relatedTypes: ["wood", "custom"],
  },
  "custom": {
    title: "Custom Gates",
    subtitle: "Your Vision, Our Craft",
    description: "Dream it, and we'll build it. From arched garden gates to intricate decorative designs, our craftsmen bring your vision to life with premium materials and expert construction.",
    image: customGateImg,
    price: "Custom Quote",
    priceRange: "Varies by design",
    features: [
      { icon: Ruler, title: "Any Size", desc: "No limitations" },
      { icon: Settings, title: "Unique Design", desc: "One-of-a-kind" },
      { icon: Shield, title: "Premium Materials", desc: "Best-in-class wood" },
      { icon: Star, title: "Artisan Craft", desc: "Hand-built quality" },
    ],
    specs: {
      width: "Any size possible",
      height: "Custom to your specs",
      design: "Arched, curved, decorative",
      materials: "Premium cedar, exotic woods",
      warranty: "Lifetime workmanship warranty",
    },
    options: [
      { name: "Arched Top Gate", price: "From $500" },
      { name: "Decorative Pattern Gate", price: "From $600" },
      { name: "Oversized Gate", price: "From $800" },
      { name: "Mixed Material (wood/metal)", price: "From $1000" },
    ],
    addOns: [
      { name: "Custom stain/finish", price: "+$100-300" },
      { name: "Decorative metalwork", price: "+$200-500" },
      { name: "Carved details", price: "+$300-800" },
      { name: "Premium wood species", price: "+20-50%" },
    ],
    faqs: [
      {
        q: "How do I start a custom gate project?",
        a: "Share your ideas, photos, or sketches during your consultation. Our designers will work with you to refine the concept and provide a detailed quote."
      },
      {
        q: "How long does a custom gate take?",
        a: "Custom gates typically require 2-4 weeks from design approval to installation, depending on complexity."
      },
      {
        q: "Can you match an existing gate or design I've seen?",
        a: "Usually yes! Bring us photos and we'll let you know if we can replicate or adapt the design."
      }
    ],
    relatedTypes: ["wood", "driveway"],
  },
};

const GateDetail = () => {
  const { type } = useParams();
  const gateData = type ? gateTypesData[type as keyof typeof gateTypesData] : null;

  if (!gateData) {
    return (
      <PageLayout>
        <div className="section-padding bg-background">
          <div className="container-custom text-center py-20">
            <h1 className="text-3xl font-bold text-foreground mb-4">Gate Type Not Found</h1>
            <p className="text-muted-foreground mb-6">The gate type you're looking for doesn't exist.</p>
            <Link to="/gates">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                View All Gate Types
              </Button>
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  const relatedTypes = gateData.relatedTypes
    .map(slug => ({ slug, ...gateTypesData[slug as keyof typeof gateTypesData] }))
    .filter(Boolean);

  return (
    <PageLayout>
      <PageHero
        title={gateData.title}
        subtitle={gateData.subtitle}
        description={gateData.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gates", href: "/gates" },
          { label: gateData.title },
        ]}
      />

      {/* Trust Bar */}
      <section className="py-6 bg-primary/5 border-b border-border">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-primary fill-primary" />
              <span className="font-medium">4.8/5 Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>Fast Installation</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>Lifetime Warranty</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-primary">
              {gateData.price}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image */}
            <div>
              <img
                src={gateData.image}
                alt={gateData.title}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>

            {/* Details */}
            <div>
              <div className="bg-primary/10 text-primary font-bold text-lg px-4 py-2 rounded-lg inline-block mb-6">
                {gateData.priceRange}
              </div>

              {/* Features */}
              <h3 className="text-xl font-bold text-foreground mb-4">Key Features</h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {gateData.features.map((feature) => (
                  <div key={feature.title} className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border">
                    <feature.icon className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-foreground">{feature.title}</div>
                      <div className="text-sm text-muted-foreground">{feature.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Specs */}
              <h3 className="text-xl font-bold text-foreground mb-4">Specifications</h3>
              <div className="bg-card rounded-xl border border-border p-6 mb-8">
                <div className="space-y-3">
                  {Object.entries(gateData.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-border last:border-0">
                      <span className="text-muted-foreground capitalize">{key}</span>
                      <span className="font-medium text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Link to="/get-quote">
                <Button size="lg" className="w-full bg-primary hover:bg-primary-dark text-primary-foreground">
                  Get Your Free Quote
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Options & Pricing */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Options */}
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">Gate Options</h3>
              <div className="space-y-4">
                {gateData.options.map((option) => (
                  <div key={option.name} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                    <span className="font-medium text-foreground">{option.name}</span>
                    <span className="text-primary font-bold">{option.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">Available Add-Ons</h3>
              <div className="space-y-4">
                {gateData.addOns.map((addon) => (
                  <div key={addon.name} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                    <span className="font-medium text-foreground">{addon.name}</span>
                    <span className="text-primary font-semibold">{addon.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {gateData.faqs.map((faq, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Types */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Other Gate Options
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {relatedTypes.map((relatedType) => (
              <Link
                key={relatedType.slug}
                to={`/gates/${relatedType.slug}`}
                className="group flex items-center gap-4 bg-card rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <img
                  src={relatedType.image}
                  alt={relatedType.title}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                    {relatedType.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{relatedType.subtitle}</p>
                  <span className="text-primary font-semibold text-sm">{relatedType.price}</span>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title={`Ready for Your ${gateData.title.replace("Gates", "Gate")}?`}
        description="Get your personalized quote in under 2 minutes"
      />
    </PageLayout>
  );
};

export default GateDetail;
