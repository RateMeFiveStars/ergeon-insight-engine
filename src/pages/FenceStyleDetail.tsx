import { useParams, Link } from "react-router-dom";
import { ArrowRight, Check, Star, Shield, Clock, ArrowLeft, Ruler, Layers, Wind, Eye } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import { Button } from "@/components/ui/button";
import privacyFenceImg from "@/assets/fences/privacy-fence.jpg";
import shadowboxFenceImg from "@/assets/fences/shadowbox-fence.jpg";
import picketFenceImg from "@/assets/fences/picket-fence.jpg";
import horizontalFenceImg from "@/assets/fences/horizontal-fence.jpg";

const fenceStylesData = {
  "board-on-board": {
    title: "Board-on-Board Fence",
    subtitle: "Complete Privacy",
    description: "Our most popular choice for maximum privacy. Overlapping boards on alternating sides create a fence that looks identical and finished from both inside and outside your property.",
    image: privacyFenceImg,
    price: "From $50/ft",
    priceRange: "$50-65 per linear foot installed",
    features: [
      { icon: Eye, title: "100% Privacy", desc: "No gaps between boards" },
      { icon: Layers, title: "Double-Sided", desc: "Looks great from both sides" },
      { icon: Wind, title: "Wind Resistant", desc: "Solid construction withstands storms" },
      { icon: Shield, title: "Durable", desc: "Built to last 20+ years" },
    ],
    specs: {
      height: "6 ft standard (4-8 ft available)",
      materials: "Cedar or Pressure-Treated",
      posts: "4x4 pressure-treated, set in concrete",
      warranty: "Lifetime workmanship warranty",
    },
    bestFor: ["Families with children", "Pet owners", "Pool areas", "Complete privacy needs"],
    notIdealFor: ["High wind areas without reinforcement", "Budget-conscious projects"],
    faqs: [
      {
        q: "What's the difference between board-on-board and basic privacy?",
        a: "Board-on-board has overlapping boards on alternating sides, making it look finished from both sides. Basic privacy has boards on one side only, showing posts on the other side."
      },
      {
        q: "Is board-on-board more expensive?",
        a: "Yes, slightly. The overlapping design uses about 25% more material but provides a premium look and complete privacy."
      },
      {
        q: "How long does installation take?",
        a: "Most residential board-on-board fences are completed in a single day. Larger projects may take 2-3 days."
      }
    ],
    relatedStyles: ["privacy", "shadowbox"],
  },
  "privacy": {
    title: "Basic Privacy Fence",
    subtitle: "Classic & Affordable",
    description: "The timeless choice for backyard privacy at an affordable price. Solid boards on one side provide complete visual barrier while keeping costs manageable.",
    image: shadowboxFenceImg,
    price: "From $55/ft",
    priceRange: "$55-70 per linear foot installed",
    features: [
      { icon: Eye, title: "Full Privacy", desc: "Complete visual barrier" },
      { icon: Shield, title: "Budget-Friendly", desc: "Best value for privacy" },
      { icon: Layers, title: "Classic Look", desc: "Timeless design" },
      { icon: Ruler, title: "Customizable", desc: "Any height available" },
    ],
    specs: {
      height: "6 ft standard (4-8 ft available)",
      materials: "Cedar or Pressure-Treated",
      posts: "4x4 pressure-treated, set in concrete",
      warranty: "Lifetime workmanship warranty",
    },
    bestFor: ["Budget-conscious homeowners", "Standard backyard fencing", "Property line definition"],
    notIdealFor: ["Shared property lines where both sides matter", "Design-focused projects"],
    faqs: [
      {
        q: "Which side faces out?",
        a: "Typically the finished (flat) side faces neighbors, but you can choose. We recommend discussing with neighbors for shared property lines."
      },
      {
        q: "Can I add lattice to the top?",
        a: "Absolutely! Lattice toppers add height and visual interest while allowing airflow."
      },
      {
        q: "How does pricing compare to other styles?",
        a: "Basic privacy is our most affordable solid fence option, about 10% less than board-on-board."
      }
    ],
    relatedStyles: ["board-on-board", "shadowbox"],
  },
  "shadowbox": {
    title: "Shadowbox Fence",
    subtitle: "Neighbor-Friendly",
    description: "The perfect compromise between privacy and aesthetics. Alternating boards on each side create partial privacy while allowing airflow, with an identical look from both sides.",
    image: picketFenceImg,
    price: "From $57/ft",
    priceRange: "$57-72 per linear foot installed",
    features: [
      { icon: Wind, title: "Excellent Airflow", desc: "Reduces wind load" },
      { icon: Layers, title: "Same Both Sides", desc: "No 'wrong' side" },
      { icon: Eye, title: "Semi-Private", desc: "Privacy at angles" },
      { icon: Shield, title: "Wind Resistant", desc: "Gaps reduce stress" },
    ],
    specs: {
      height: "6 ft standard (4-8 ft available)",
      materials: "Cedar or Pressure-Treated",
      posts: "4x4 pressure-treated, set in concrete",
      warranty: "Lifetime workmanship warranty",
    },
    bestFor: ["Shared property lines", "Windy locations", "Good neighbor situations", "Areas requiring airflow"],
    notIdealFor: ["Complete privacy needs", "Pool enclosures (may not meet code)"],
    faqs: [
      {
        q: "How much privacy does shadowbox provide?",
        a: "About 70-80% privacy at most angles. Direct head-on views will show some visibility, but angled views are blocked."
      },
      {
        q: "Is it good for windy areas?",
        a: "Excellent! The alternating boards allow wind to pass through, reducing stress on posts and preventing damage."
      },
      {
        q: "Will it meet pool fence requirements?",
        a: "Check your local codes. Many require solid fencing for pools. We can advise during your consultation."
      }
    ],
    relatedStyles: ["board-on-board", "privacy"],
  },
  "horizontal": {
    title: "Horizontal Fence",
    subtitle: "Modern & Contemporary",
    description: "Make a statement with clean horizontal lines. This modern design transforms your property with a sleek, architectural aesthetic that complements contemporary homes.",
    image: horizontalFenceImg,
    price: "From $85/ft",
    priceRange: "$85-120 per linear foot installed",
    features: [
      { icon: Ruler, title: "Modern Design", desc: "Contemporary aesthetic" },
      { icon: Layers, title: "Clean Lines", desc: "Architectural statement" },
      { icon: Shield, title: "Premium Build", desc: "High-quality materials" },
      { icon: Eye, title: "Customizable Gaps", desc: "Control privacy level" },
    ],
    specs: {
      height: "6 ft standard (custom available)",
      materials: "Premium Cedar recommended",
      posts: "6x6 or steel posts available",
      warranty: "Lifetime workmanship warranty",
    },
    bestFor: ["Modern/contemporary homes", "Design-conscious homeowners", "Curb appeal focus", "Premium properties"],
    notIdealFor: ["Traditional home styles", "Budget projects"],
    faqs: [
      {
        q: "Why is horizontal more expensive?",
        a: "Horizontal fencing requires more precise construction, often uses premium materials, and may need stronger posts to prevent sagging over long spans."
      },
      {
        q: "Can I choose the board spacing?",
        a: "Yes! We offer tight spacing for privacy, moderate gaps for a balanced look, or wider spacing for a more open feel."
      },
      {
        q: "Do horizontal boards sag over time?",
        a: "Not with proper construction. We use appropriate spans and support to ensure your fence stays straight for decades."
      }
    ],
    relatedStyles: ["board-on-board", "privacy"],
  },
};

const FenceStyleDetail = () => {
  const { style } = useParams();
  const fenceData = style ? fenceStylesData[style as keyof typeof fenceStylesData] : null;

  if (!fenceData) {
    return (
      <PageLayout>
        <div className="section-padding bg-background">
          <div className="container-custom text-center py-20">
            <h1 className="text-3xl font-bold text-foreground mb-4">Style Not Found</h1>
            <p className="text-muted-foreground mb-6">The fence style you're looking for doesn't exist.</p>
            <Link to="/wood-fences">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                View All Fence Styles
              </Button>
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  const relatedStyles = fenceData.relatedStyles
    .map(slug => ({ slug, ...fenceStylesData[slug as keyof typeof fenceStylesData] }))
    .filter(Boolean);

  return (
    <PageLayout>
      <PageHero
        title={fenceData.title}
        subtitle={fenceData.subtitle}
        description={fenceData.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Wood Fences", href: "/wood-fences" },
          { label: fenceData.title },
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
              <span>Same-Day Installation</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>Lifetime Warranty</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-primary">
              {fenceData.price}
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
                src={fenceData.image}
                alt={fenceData.title}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>

            {/* Details */}
            <div>
              <div className="bg-primary/10 text-primary font-bold text-lg px-4 py-2 rounded-lg inline-block mb-6">
                {fenceData.priceRange}
              </div>

              {/* Features */}
              <h3 className="text-xl font-bold text-foreground mb-4">Key Features</h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {fenceData.features.map((feature) => (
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
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Height</span>
                    <span className="font-medium text-foreground">{fenceData.specs.height}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Materials</span>
                    <span className="font-medium text-foreground">{fenceData.specs.materials}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Posts</span>
                    <span className="font-medium text-foreground">{fenceData.specs.posts}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Warranty</span>
                    <span className="font-medium text-primary">{fenceData.specs.warranty}</span>
                  </div>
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

      {/* Best For / Not Ideal For */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Check className="w-6 h-6 text-green-500" />
                Best For
              </h3>
              <ul className="space-y-3">
                {fenceData.bestFor.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-white text-sm font-bold">!</span>
                Consider Alternatives If
              </h3>
              <ul className="space-y-3">
                {fenceData.notIdealFor.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 text-xs font-bold flex-shrink-0">!</span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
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
            {fenceData.faqs.map((faq, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Styles */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Compare Other Styles
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {relatedStyles.map((relatedStyle) => (
              <Link
                key={relatedStyle.slug}
                to={`/wood-fences/${relatedStyle.slug}`}
                className="group flex items-center gap-4 bg-card rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <img
                  src={relatedStyle.image}
                  alt={relatedStyle.title}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                    {relatedStyle.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{relatedStyle.subtitle}</p>
                  <span className="text-primary font-semibold text-sm">{relatedStyle.price}</span>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title={`Ready for Your ${fenceData.title}?`}
        description="Get your personalized quote in under 2 minutes"
      />
    </PageLayout>
  );
};

export default FenceStyleDetail;
