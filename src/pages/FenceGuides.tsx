import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, DollarSign, Scale, Wrench, Ruler, FileText } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";

const guideCategories = [
  {
    title: "Fence Types & Designs",
    slug: "types",
    icon: Ruler,
    description: "Compare privacy, shadowbox, picket, horizontal, and more to find your perfect style.",
    articles: [
      "Privacy Fence vs Shadowbox: Which is Right for You?",
      "Horizontal Fence Design Ideas for Modern Homes",
      "Picket Fence Styles: Traditional to Contemporary",
      "Custom Fence Designs: Making Your Vision Reality",
    ],
  },
  {
    title: "Pricing & Cost Guides",
    slug: "pricing",
    icon: DollarSign,
    description: "Understand wood fence costs in Toronto & GTA. Get detailed breakdowns and budgeting tips.",
    articles: [
      "Complete Wood Fence Pricing Guide 2026",
      "Cost Breakdown: Materials vs Labor",
      "How to Budget for Your Fence Project",
      "Getting the Best Value Without Sacrificing Quality",
    ],
    featured: true,
  },
  {
    title: "GTA Fence Laws & Permits",
    slug: "permits",
    icon: Scale,
    description: "Navigate Toronto and GTA bylaws, height restrictions, property line rules, and permit requirements.",
    articles: [
      "Toronto Fence Bylaws: What You Need to Know",
      "Do I Need a Permit for My Fence?",
      "Property Line Fencing Rules in Ontario",
      "Height Restrictions by Municipality",
    ],
  },
  {
    title: "Maintenance & Care",
    slug: "maintenance",
    icon: Wrench,
    description: "Keep your wood fence looking great for years with proper staining, cleaning, and repair tips.",
    articles: [
      "When to Stain Your New Wood Fence",
      "Annual Fence Maintenance Checklist",
      "How to Fix Common Fence Problems",
      "Extending the Life of Your Wood Fence",
    ],
  },
  {
    title: "Planning & Installation",
    slug: "planning",
    icon: FileText,
    description: "Everything you need to know before, during, and after your fence installation.",
    articles: [
      "How to Prepare for Fence Installation Day",
      "What to Expect During Installation",
      "DIY vs Professional Installation",
      "Questions to Ask Your Fence Contractor",
    ],
  },
  {
    title: "Material Comparisons",
    slug: "materials",
    icon: BookOpen,
    description: "Cedar vs pressure-treated, wood species options, and material quality differences.",
    articles: [
      "Cedar vs Pressure-Treated: Complete Comparison",
      "Understanding Wood Grades for Fencing",
      "Best Wood Species for Ontario Climate",
      "Hardware and Fastener Options",
    ],
  },
];

const featuredGuide = {
  title: "Complete Wood Fence Pricing Guide 2026",
  description: "Get detailed cost breakdowns for all fence styles: Board-on-board from $50/ft, Privacy from $55/ft, Shadowbox from $57/ft, Horizontal from $85/ft. Understand what affects your quote.",
  href: "/fence-guides/pricing",
};

const FenceGuides = () => {
  return (
    <PageLayout>
      <PageHero
        title="Wood Fence Education Center"
        subtitle="Fence Guides"
        description="Make informed decisions with our comprehensive guides on fence types, pricing, permits, and maintenance. Become the wood fence education hub of the GTA."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Fence Guides" },
        ]}
        showCTA={false}
      />

      {/* Featured Guide */}
      <section className="py-10 bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                <DollarSign className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full font-medium">
                    Featured
                  </span>
                  <span className="text-muted-foreground text-sm">Most Popular</span>
                </div>
                <h3 className="font-bold text-foreground text-lg">{featuredGuide.title}</h3>
                <p className="text-muted-foreground text-sm max-w-xl">{featuredGuide.description}</p>
              </div>
            </div>
            <Link
              to={featuredGuide.href}
              className="flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:bg-primary-dark transition-colors"
            >
              Read Guide
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Filter/Categories */}
      <section className="py-6 bg-secondary border-b border-border sticky top-[72px] z-30">
        <div className="container-custom">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <span className="text-muted-foreground text-sm whitespace-nowrap">Filter by:</span>
            {guideCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/fence-guides/${cat.slug}`}
                className="whitespace-nowrap px-4 py-2 bg-background rounded-full border border-border hover:border-primary/30 hover:text-primary transition-colors text-sm font-medium"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Guide Categories */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guideCategories.map((category) => (
              <div
                key={category.slug}
                className="bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">{category.title}</h3>
                      <span className="text-xs text-muted-foreground">
                        {category.articles.length} articles
                      </span>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">
                    {category.description}
                  </p>
                </div>

                <div className="border-t border-border">
                  {category.articles.slice(0, 3).map((article, index) => (
                    <Link
                      key={index}
                      to={`/fence-guides/${category.slug}`}
                      className="flex items-center justify-between p-4 hover:bg-secondary transition-colors border-b border-border last:border-0"
                    >
                      <span className="text-sm text-foreground hover:text-primary transition-colors line-clamp-1">
                        {article}
                      </span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    </Link>
                  ))}
                </div>

                <div className="p-4 bg-secondary/50">
                  <Link
                    to={`/fence-guides/${category.slug}`}
                    className="text-primary font-semibold text-sm hover:underline flex items-center gap-1"
                  >
                    View All {category.title}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        variant="secondary"
        title="Have Questions? Get Expert Answers"
        description="Our fence specialists are happy to help with any questions"
      />
    </PageLayout>
  );
};

export default FenceGuides;
