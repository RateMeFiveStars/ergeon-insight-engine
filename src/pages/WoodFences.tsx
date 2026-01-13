import { Link } from "react-router-dom";
import { ArrowRight, Check, Star, Shield, Clock } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import privacyFenceImg from "@/assets/fences/privacy-fence.jpg";
import shadowboxFenceImg from "@/assets/fences/shadowbox-fence.jpg";
import picketFenceImg from "@/assets/fences/picket-fence.jpg";
import horizontalFenceImg from "@/assets/fences/horizontal-fence.jpg";

const fenceStyles = [
  {
    title: "Board-on-Board Fence",
    slug: "board-on-board",
    description: "Complete privacy with overlapping boards on both sides. Looks clean and solid from inside and outside. Our most popular choice for backyards.",
    image: privacyFenceImg,
    price: "From $50/ft",
    features: ["Full privacy", "No gaps", "Looks great both sides", "Wind resistant"],
    bestFor: ["Families with kids", "Pet owners", "Pool areas"],
  },
  {
    title: "Basic Privacy Fence",
    slug: "privacy",
    description: "Classic solid privacy fencing with boards on one side. Perfect for backyards and pool areas requiring full privacy at a lower cost.",
    image: shadowboxFenceImg,
    price: "From $55/ft",
    features: ["Full privacy", "Budget-friendly", "Classic look", "Easy maintenance"],
    bestFor: ["Budget-conscious", "Standard backyards", "Property lines"],
  },
  {
    title: "Shadowbox Fence",
    slug: "shadowbox",
    description: "Partial privacy with airflow. Boards alternate on each side creating a balanced look that's identical from both sides - ideal for shared property lines.",
    image: picketFenceImg,
    price: "From $57/ft",
    features: ["Good airflow", "Same look both sides", "Partial privacy", "Neighbor-friendly"],
    bestFor: ["Shared property lines", "Windy areas", "Good neighbor situations"],
  },
  {
    title: "Horizontal Fence",
    slug: "horizontal",
    description: "Modern, contemporary design with horizontal slats. Perfect for modern homes looking for a sleek, architectural aesthetic.",
    image: horizontalFenceImg,
    price: "From $85/ft",
    features: ["Modern design", "Clean lines", "Architectural look", "Premium materials"],
    bestFor: ["Modern homes", "Design-conscious", "Curb appeal focus"],
  },
];

const pricingFactors = [
  { factor: "Fence style", impact: "Style complexity affects labor and materials" },
  { factor: "Linear footage", impact: "Total length of fence needed" },
  { factor: "Material choice", impact: "Cedar vs pressure-treated wood" },
  { factor: "Height", impact: "Standard 6ft vs custom heights" },
  { factor: "Gates", impact: "Number and type of gates needed" },
  { factor: "Terrain", impact: "Slopes, rocks, or obstacles" },
];

const faqs = [
  {
    question: "How much does a wood fence cost in Toronto?",
    answer: "Wood fence costs in Toronto range from $50-85 per linear foot installed, depending on style and materials. Board-on-board starts at $50/ft, privacy at $55/ft, shadowbox at $57/ft, and horizontal at $85/ft. Get an instant quote for your specific project.",
  },
  {
    question: "What's the best wood for fencing in Ontario?",
    answer: "Cedar and pressure-treated wood are the best choices for Ontario's climate. Cedar offers natural rot resistance and beauty, while pressure-treated is more budget-friendly with excellent durability when properly maintained.",
  },
  {
    question: "How long does wood fence installation take?",
    answer: "Most residential wood fence installations are completed in a single day (8 hours or less). Larger projects or those with complex terrain may take 2-3 days. We always provide a timeline during your free site visit.",
  },
  {
    question: "Do I need a permit for a fence in Toronto?",
    answer: "In most Toronto neighborhoods, fences under 2 meters (6.5 feet) don't require a permit. However, corner lots and properties near ravines may have restrictions. We handle all permit requirements as part of our service.",
  },
];

const WoodFences = () => {
  return (
    <PageLayout>
      <PageHero
        title="Wood Fence Installation in Toronto & GTA"
        subtitle="Wood Fences"
        description="Transform your property with a beautiful, durable wood fence. We specialize exclusively in wood fencing, delivering quality craftsmanship with transparent pricing and lifetime warranty."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Wood Fences" },
        ]}
      />

      {/* Wood-Only Positioning */}
      <section className="py-12 bg-primary/5 border-b border-border">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Wood-Only Specialists</h3>
                <p className="text-muted-foreground text-sm">We focus 100% on wood fencing for unmatched expertise</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span>4.8/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>Same-Day Install</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>Lifetime Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fence Styles Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Choose Your Fence Style
            </h2>
            <p className="text-muted-foreground text-lg">
              Each style offers different benefits. Not sure which is right for you? 
              Our experts will help you choose during your free consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {fenceStyles.map((style) => (
              <Link
                key={style.slug}
                to={`/wood-fences/${style.slug}`}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-xl transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={style.image}
                    alt={style.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground font-semibold px-4 py-2 rounded-full text-sm">
                      {style.price}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {style.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {style.description}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {style.features.map((feature) => (
                      <span
                        key={feature}
                        className="bg-secondary text-foreground text-xs px-3 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Best For */}
                  <div className="pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Best for:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {style.bestFor.map((use) => (
                        <span key={use} className="text-sm text-primary font-medium">
                          {use}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center text-primary font-semibold mt-4 group-hover:gap-2 transition-all">
                    View Details & Pricing
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Factors */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
                Transparent Pricing
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                What Affects Your Fence Cost?
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                We believe in transparent pricing. Here's what factors into your quote, 
                so you know exactly what you're paying for.
              </p>

              <div className="space-y-4">
                {pricingFactors.map((item) => (
                  <div key={item.factor} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-foreground">{item.factor}:</span>
                      <span className="text-muted-foreground ml-1">{item.impact}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">Quick Price Ranges</h3>
              <div className="space-y-4">
                {fenceStyles.map((style) => (
                  <div key={style.slug} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <span className="font-medium text-foreground">{style.title}</span>
                    <span className="text-primary font-bold">{style.price}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">
                  * Prices are per linear foot, installed. Gates start at $300.
                </p>
                <Link
                  to="/wood-fences/pricing"
                  className="text-primary font-semibold hover:underline flex items-center gap-1"
                >
                  View Full Pricing Guide
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Common questions about wood fence installation in Toronto & GTA
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Build Your Dream Fence?"
        description="Get your free, no-obligation quote in under 2 minutes"
      />
    </PageLayout>
  );
};

export default WoodFences;
