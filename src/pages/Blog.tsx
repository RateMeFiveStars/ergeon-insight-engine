import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";

const blogPosts = [
  { title: "Complete Wood Fence Pricing Guide 2026", category: "Pricing", date: "Jan 10, 2026", slug: "pricing-guide-2026" },
  { title: "Cedar vs Pressure-Treated: Which is Right for You?", category: "Materials", date: "Jan 5, 2026", slug: "cedar-vs-pressure-treated" },
  { title: "Toronto Fence Permit Requirements Explained", category: "Permits", date: "Dec 28, 2025", slug: "toronto-permit-requirements" },
  { title: "When to Stain Your New Wood Fence", category: "Maintenance", date: "Dec 20, 2025", slug: "when-to-stain-fence" },
  { title: "Privacy Fence vs Shadowbox: Complete Comparison", category: "Fence Types", date: "Dec 15, 2025", slug: "privacy-vs-shadowbox" },
  { title: "How to Prepare for Fence Installation Day", category: "Installation", date: "Dec 10, 2025", slug: "prepare-for-installation" },
];

const Blog = () => {
  return (
    <PageLayout>
      <PageHero
        title="Fence Blog & News"
        subtitle="Blog"
        description="Tips, guides, and updates from Toronto's wood fence specialists."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        showCTA={false}
      />

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <span className="text-xs text-primary font-medium uppercase tracking-wider">{post.category}</span>
                <h3 className="text-lg font-bold text-foreground mt-2 mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </div>
                <div className="flex items-center text-primary font-medium text-sm mt-4 group-hover:gap-2 transition-all">
                  Read More <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Blog;
