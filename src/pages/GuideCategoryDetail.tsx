import { useParams, Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, BookOpen, DollarSign, Scale, Wrench, Ruler, FileText, Clock, Calendar } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import { Button } from "@/components/ui/button";

const guideCategoriesData = {
  "types": {
    title: "Fence Types & Designs",
    icon: Ruler,
    description: "Explore the different wood fence styles available and find the perfect design for your property. From classic privacy fences to modern horizontal designs.",
    articles: [
      {
        title: "Privacy Fence vs Shadowbox: Which is Right for You?",
        excerpt: "Compare two popular fence styles to understand their differences in privacy, airflow, appearance, and cost.",
        readTime: "7 min read",
        date: "Jan 8, 2026",
      },
      {
        title: "Horizontal Fence Design Ideas for Modern Homes",
        excerpt: "Discover contemporary horizontal fence designs that complement modern architecture and boost curb appeal.",
        readTime: "6 min read",
        date: "Jan 3, 2026",
      },
      {
        title: "Picket Fence Styles: Traditional to Contemporary",
        excerpt: "From classic white pickets to modern takes, explore the versatility of picket fence designs.",
        readTime: "5 min read",
        date: "Dec 28, 2025",
      },
      {
        title: "Custom Fence Designs: Making Your Vision Reality",
        excerpt: "Learn how custom fence designs work, from initial concept to finished installation.",
        readTime: "8 min read",
        date: "Dec 20, 2025",
      },
      {
        title: "Board-on-Board vs Privacy: Understanding the Difference",
        excerpt: "Both offer privacy, but there are key differences. Here's what you need to know.",
        readTime: "5 min read",
        date: "Dec 15, 2025",
      },
    ],
  },
  "pricing": {
    title: "Pricing & Cost Guides",
    icon: DollarSign,
    description: "Understand wood fence costs in Toronto & GTA. Get detailed breakdowns, budgeting tips, and learn what factors affect your quote.",
    articles: [
      {
        title: "Complete Wood Fence Pricing Guide 2026",
        excerpt: "Detailed cost breakdowns for all fence styles: Board-on-board from $50/ft, Privacy from $55/ft, and more.",
        readTime: "10 min read",
        date: "Jan 10, 2026",
        featured: true,
      },
      {
        title: "Cost Breakdown: Materials vs Labor",
        excerpt: "Understand how your fence quote breaks down between materials, labor, and other costs.",
        readTime: "6 min read",
        date: "Jan 5, 2026",
      },
      {
        title: "How to Budget for Your Fence Project",
        excerpt: "Planning a fence installation? Here's how to budget effectively and avoid surprises.",
        readTime: "5 min read",
        date: "Dec 30, 2025",
      },
      {
        title: "Getting the Best Value Without Sacrificing Quality",
        excerpt: "Smart strategies to maximize value on your fence project without cutting corners.",
        readTime: "7 min read",
        date: "Dec 22, 2025",
      },
      {
        title: "Why Fence Prices Vary: What You're Really Paying For",
        excerpt: "The hidden factors that explain price differences between fence quotes.",
        readTime: "6 min read",
        date: "Dec 15, 2025",
      },
    ],
  },
  "permits": {
    title: "GTA Fence Laws & Permits",
    icon: Scale,
    description: "Navigate Toronto and GTA bylaws, height restrictions, property line rules, and permit requirements with our comprehensive guides.",
    articles: [
      {
        title: "Toronto Fence Bylaws: What You Need to Know",
        excerpt: "Complete guide to Toronto's fence regulations including height limits, setbacks, and permit requirements.",
        readTime: "8 min read",
        date: "Jan 7, 2026",
        featured: true,
      },
      {
        title: "Do I Need a Permit for My Fence?",
        excerpt: "Quick guide to understanding when fence permits are required in the GTA.",
        readTime: "4 min read",
        date: "Jan 2, 2026",
      },
      {
        title: "Property Line Fencing Rules in Ontario",
        excerpt: "Understanding shared fence responsibilities and property line placement rules.",
        readTime: "6 min read",
        date: "Dec 27, 2025",
      },
      {
        title: "Height Restrictions by Municipality",
        excerpt: "Fence height limits across Toronto, Mississauga, Vaughan, and other GTA cities.",
        readTime: "5 min read",
        date: "Dec 20, 2025",
      },
      {
        title: "Corner Lot Fence Requirements",
        excerpt: "Special considerations and regulations for fencing on corner properties.",
        readTime: "5 min read",
        date: "Dec 12, 2025",
      },
    ],
  },
  "maintenance": {
    title: "Maintenance & Care",
    icon: Wrench,
    description: "Keep your wood fence looking great for years with proper staining, cleaning, repair tips, and seasonal maintenance advice.",
    articles: [
      {
        title: "When to Stain Your New Wood Fence",
        excerpt: "Timing matters when staining a new wood fence. Learn why waiting is important.",
        readTime: "4 min read",
        date: "Jan 6, 2026",
        featured: true,
      },
      {
        title: "Annual Fence Maintenance Checklist",
        excerpt: "Keep your fence in top condition with this seasonal maintenance checklist.",
        readTime: "5 min read",
        date: "Dec 28, 2025",
      },
      {
        title: "How to Fix Common Fence Problems",
        excerpt: "DIY solutions for leaning posts, loose boards, and other common issues.",
        readTime: "7 min read",
        date: "Dec 18, 2025",
      },
      {
        title: "Extending the Life of Your Wood Fence",
        excerpt: "Professional tips to maximize the lifespan of your wood fence investment.",
        readTime: "6 min read",
        date: "Dec 10, 2025",
      },
      {
        title: "Choosing the Right Stain for Your Fence",
        excerpt: "Compare stain types, colors, and application methods for best results.",
        readTime: "6 min read",
        date: "Dec 2, 2025",
      },
    ],
  },
  "planning": {
    title: "Planning & Installation",
    icon: FileText,
    description: "Everything you need to know before, during, and after your fence installation. Prepare for a smooth project from start to finish.",
    articles: [
      {
        title: "How to Prepare for Fence Installation Day",
        excerpt: "Get ready for a smooth installation with these preparation tips.",
        readTime: "4 min read",
        date: "Jan 4, 2026",
        featured: true,
      },
      {
        title: "What to Expect During Installation",
        excerpt: "A step-by-step walkthrough of the fence installation process.",
        readTime: "5 min read",
        date: "Dec 29, 2025",
      },
      {
        title: "DIY vs Professional Installation",
        excerpt: "Honest comparison of DIY and professional fence installation options.",
        readTime: "8 min read",
        date: "Dec 21, 2025",
      },
      {
        title: "Questions to Ask Your Fence Contractor",
        excerpt: "Essential questions to ensure you hire the right fence professional.",
        readTime: "5 min read",
        date: "Dec 14, 2025",
      },
      {
        title: "Timeline: From Quote to Completed Fence",
        excerpt: "Understand the typical timeline for a fence installation project.",
        readTime: "4 min read",
        date: "Dec 7, 2025",
      },
    ],
  },
  "materials": {
    title: "Material Comparisons",
    icon: BookOpen,
    description: "Cedar vs pressure-treated, wood species options, and material quality differences. Make informed decisions about your fence materials.",
    articles: [
      {
        title: "Cedar vs Pressure-Treated: Complete Comparison",
        excerpt: "The definitive guide to choosing between cedar and pressure-treated wood.",
        readTime: "9 min read",
        date: "Jan 5, 2026",
        featured: true,
      },
      {
        title: "Understanding Wood Grades for Fencing",
        excerpt: "What wood grades mean and why they matter for your fence.",
        readTime: "5 min read",
        date: "Dec 26, 2025",
      },
      {
        title: "Best Wood Species for Ontario Climate",
        excerpt: "Which wood types perform best in Ontario's freeze-thaw cycles.",
        readTime: "6 min read",
        date: "Dec 17, 2025",
      },
      {
        title: "Hardware and Fastener Options",
        excerpt: "Choosing the right nails, screws, and hardware for lasting results.",
        readTime: "5 min read",
        date: "Dec 9, 2025",
      },
      {
        title: "Sustainable Wood Sourcing: What to Look For",
        excerpt: "How to ensure your fence wood comes from responsible sources.",
        readTime: "4 min read",
        date: "Dec 1, 2025",
      },
    ],
  },
};

const GuideCategoryDetail = () => {
  const { category } = useParams();
  const categoryData = category ? guideCategoriesData[category as keyof typeof guideCategoriesData] : null;

  if (!categoryData) {
    return (
      <PageLayout>
        <div className="section-padding bg-background">
          <div className="container-custom text-center py-20">
            <h1 className="text-3xl font-bold text-foreground mb-4">Category Not Found</h1>
            <p className="text-muted-foreground mb-6">The guide category you're looking for doesn't exist.</p>
            <Link to="/fence-guides">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                View All Guides
              </Button>
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  const IconComponent = categoryData.icon;
  const featuredArticle = categoryData.articles.find(a => 'featured' in a && a.featured);
  const allCategories = Object.entries(guideCategoriesData).map(([slug, data]) => ({
    slug,
    title: data.title,
    icon: data.icon,
  }));

  return (
    <PageLayout>
      <PageHero
        title={categoryData.title}
        subtitle="Fence Guides"
        description={categoryData.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Fence Guides", href: "/fence-guides" },
          { label: categoryData.title },
        ]}
        showCTA={false}
      />

      {/* Category Navigation */}
      <section className="py-4 bg-secondary border-b border-border sticky top-[72px] z-30">
        <div className="container-custom">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <span className="text-muted-foreground text-sm whitespace-nowrap">Browse:</span>
            {allCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/fence-guides/${cat.slug}`}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat.slug === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-background border border-border hover:border-primary/30"
                }`}
              >
                {cat.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-10 bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                  <IconComponent className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full font-medium">
                      Featured
                    </span>
                    <span className="text-muted-foreground text-sm">{featuredArticle.readTime}</span>
                  </div>
                  <h3 className="font-bold text-foreground text-lg">{featuredArticle.title}</h3>
                  <p className="text-muted-foreground text-sm max-w-xl">{featuredArticle.excerpt}</p>
                </div>
              </div>
              <Button className="bg-primary hover:bg-primary-dark text-primary-foreground">
                Read Article
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* All Articles */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            All {categoryData.title} Articles
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryData.articles.map((article, index) => (
              <div
                key={index}
                className="group bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-primary" />
                    </div>
                    {'featured' in article && article.featured && (
                      <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full font-medium">
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-secondary/50 border-t border-border">
                  <span className="text-primary font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Back Link */}
          <div className="mt-12 text-center">
            <Link
              to="/fence-guides"
              className="text-primary font-semibold hover:underline inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Guides
            </Link>
          </div>
        </div>
      </section>

      {/* Related Categories */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            Explore Other Topics
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {allCategories
              .filter(c => c.slug !== category)
              .slice(0, 3)
              .map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/fence-guides/${cat.slug}`}
                  className="group flex items-center gap-4 bg-card rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <cat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                      {cat.title}
                    </h4>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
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

export default GuideCategoryDetail;
