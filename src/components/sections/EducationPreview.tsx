import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, FileText, Scale, Wrench } from "lucide-react";

const articles = [
  {
    icon: FileText,
    title: "Fence Types & Designs",
    description: "Compare privacy, shadowbox, picket, and more to find your perfect style.",
    href: "/learning-hub/types",
  },
  {
    icon: Scale,
    title: "GTA Fence Laws & Permits",
    description: "Understand local bylaws, height restrictions, and permit requirements.",
    href: "/learning-hub/permits",
  },
  {
    icon: Wrench,
    title: "Maintenance & Care",
    description: "Keep your wood fence looking great for years with proper care tips.",
    href: "/learning-hub/maintenance",
  },
];

export const EducationPreview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left - Intro */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-7 h-7 text-primary" />
              </div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
                Learning Hub
              </span>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Fence Education Center
              </h2>
              <p className="text-muted-foreground mb-6">
                Make informed decisions with our comprehensive guides on fence types,
                pricing, permits, and maintenance.
              </p>
              <Link
                to="/learning-hub"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                Explore All Guides
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Right - Articles */}
          <div className="lg:col-span-2 space-y-4">
            {articles.map((article) => (
              <Link
                key={article.title}
                to={article.href}
                className="group flex items-start gap-5 p-6 bg-secondary rounded-xl hover:bg-primary/5 transition-colors border border-transparent hover:border-primary/20"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <article.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground">{article.description}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
              </Link>
            ))}

            {/* Featured Article */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 mt-6 border border-primary/20">
              <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-2">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Featured Guide
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Complete Wood Fence Pricing Guide 2026
              </h3>
              <p className="text-muted-foreground mb-4">
                Get detailed cost breakdowns: Board-on-board from $50/ft, Privacy from $55/ft, 
                Shadowbox from $57/ft, Horizontal from $85/ft. Gates starting at $300.
              </p>
              <Link
                to="/learning-hub/pricing"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                Read Full Guide
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationPreview;