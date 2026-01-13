import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Calendar, Clock, User, Tag, Search, ArrowLeft } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import privacyFenceImg from "@/assets/fences/privacy-fence.jpg";
import shadowboxFenceImg from "@/assets/fences/shadowbox-fence.jpg";
import horizontalFenceImg from "@/assets/fences/horizontal-fence.jpg";

const blogPosts = [
  { 
    title: "Complete Wood Fence Pricing Guide 2026", 
    excerpt: "Get detailed cost breakdowns for all fence styles: Board-on-board from $50/ft, Privacy from $55/ft, Shadowbox from $57/ft, Horizontal from $85/ft. Understand what affects your quote.",
    category: "Pricing", 
    date: "Jan 10, 2026", 
    readTime: "8 min read",
    slug: "pricing-guide-2026",
    image: privacyFenceImg,
    featured: true,
  },
  { 
    title: "Cedar vs Pressure-Treated: Which is Right for You?", 
    excerpt: "Compare the two most popular wood options for fencing in Ontario. Learn about durability, cost, maintenance, and which is best for your project.",
    category: "Materials", 
    date: "Jan 5, 2026", 
    readTime: "6 min read",
    slug: "cedar-vs-pressure-treated",
    image: horizontalFenceImg,
    featured: true,
  },
  { 
    title: "Toronto Fence Permit Requirements Explained", 
    excerpt: "Everything you need to know about fence permits in Toronto and the GTA. Height restrictions, property line rules, and when you need approval.",
    category: "Permits", 
    date: "Dec 28, 2025", 
    readTime: "5 min read",
    slug: "toronto-permit-requirements",
    image: shadowboxFenceImg,
    featured: true,
  },
  { 
    title: "When to Stain Your New Wood Fence", 
    excerpt: "Timing matters when staining a new wood fence. Learn why waiting is important and how to properly protect your investment.",
    category: "Maintenance", 
    date: "Dec 20, 2025",
    readTime: "4 min read", 
    slug: "when-to-stain-fence",
    image: privacyFenceImg,
  },
  { 
    title: "Privacy Fence vs Shadowbox: Complete Comparison", 
    excerpt: "Can't decide between privacy and shadowbox styles? This guide breaks down the pros, cons, and best uses for each type.",
    category: "Fence Types", 
    date: "Dec 15, 2025",
    readTime: "7 min read", 
    slug: "privacy-vs-shadowbox",
    image: shadowboxFenceImg,
  },
  { 
    title: "How to Prepare for Fence Installation Day", 
    excerpt: "Get the most out of your installation day with these simple preparation steps. From clearing the fence line to marking utilities.",
    category: "Installation", 
    date: "Dec 10, 2025",
    readTime: "4 min read", 
    slug: "prepare-for-installation",
    image: horizontalFenceImg,
  },
  {
    title: "5 Signs Your Fence Needs Replacing",
    excerpt: "Is it time for a new fence? Learn the telltale signs that repair isn't enough and replacement is the better investment.",
    category: "Maintenance",
    date: "Dec 5, 2025",
    readTime: "5 min read",
    slug: "signs-fence-needs-replacing",
    image: privacyFenceImg,
  },
  {
    title: "Horizontal Fence Design Ideas for Modern Homes",
    excerpt: "Explore contemporary horizontal fence designs that complement modern architecture. From spacing options to material choices.",
    category: "Fence Types",
    date: "Nov 28, 2025",
    readTime: "6 min read",
    slug: "horizontal-fence-designs",
    image: horizontalFenceImg,
  },
];

const categories = ["All", "Pricing", "Materials", "Permits", "Maintenance", "Fence Types", "Installation"];

const BlogPost = ({ slug }: { slug: string }) => {
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <PageLayout>
        <div className="section-padding bg-background">
          <div className="container-custom text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Post Not Found</h1>
            <Link to="/blog" className="text-primary hover:underline">
              ← Back to Blog
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHero
        title={post.title}
        subtitle={post.category}
        description={post.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
        showCTA={false}
      />

      <article className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {post.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                {post.category}
              </div>
            </div>

            {/* Featured Image */}
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-64 md:h-96 object-cover rounded-2xl mb-8"
            />

            {/* Content Placeholder */}
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground text-lg mb-6">
                {post.excerpt}
              </p>

              <div className="bg-secondary rounded-xl p-8 my-8">
                <h3 className="text-xl font-bold text-foreground mb-4">Ready to Get Started?</h3>
                <p className="text-muted-foreground mb-4">
                  Get your free, personalized quote in under 2 minutes. Our instant estimator 
                  gives you accurate pricing for your specific project.
                </p>
                <Link to="/get-quote">
                  <Button className="bg-primary hover:bg-primary-dark text-primary-foreground">
                    Get Your Free Quote
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              <p className="text-muted-foreground">
                For more information about wood fence options in Toronto and the GTA, 
                browse our <Link to="/fence-guides" className="text-primary hover:underline">Fence Guides</Link> or 
                check out our <Link to="/projects" className="text-primary hover:underline">recent projects</Link> for inspiration.
              </p>
            </div>

            {/* Back to Blog */}
            <div className="mt-12 pt-8 border-t border-border">
              <Link
                to="/blog"
                className="flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to All Posts
              </Link>
            </div>
          </div>
        </div>
      </article>

      <CTABanner
        variant="secondary"
        title="Have Questions?"
        description="Our fence experts are here to help"
      />
    </PageLayout>
  );
};

const BlogList = () => {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const categoryMatch = categoryFilter === "All" || post.category === categoryFilter;
    const searchMatch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const featuredPosts = blogPosts.filter(p => p.featured);

  return (
    <PageLayout>
      <PageHero
        title="Fence Blog & Resources"
        subtitle="Blog"
        description="Expert tips, comprehensive guides, and industry updates from Toronto's wood fence specialists. Learn everything you need to know about wood fencing."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        showCTA={false}
      />

      {/* Featured Posts */}
      <section className="py-12 bg-secondary border-b border-border">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-foreground mb-6">Featured Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group relative rounded-xl overflow-hidden h-64"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-primary text-xs font-medium uppercase tracking-wider">
                    {post.category}
                  </span>
                  <h3 className="text-white font-bold mt-1 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-2 text-white/70 text-sm">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-6 bg-background border-b border-border sticky top-[72px] z-30">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setCategoryFilter(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    categoryFilter === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary border border-border hover:border-primary/30"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No articles match your search.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setCategoryFilter("All");
                  setSearchQuery("");
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-lg transition-all"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </div>
                      <span className="text-muted-foreground">{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Results Count */}
          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              Showing {filteredPosts.length} of {blogPosts.length} articles
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-12 bg-secondary border-y border-border">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-foreground mb-3">Stay Updated</h3>
            <p className="text-muted-foreground mb-6">
              Get the latest fence tips, seasonal promotions, and industry updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1"
              />
              <Button className="bg-primary hover:bg-primary-dark text-primary-foreground">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Start Your Project?"
        description="Get your free quote in under 2 minutes"
      />
    </PageLayout>
  );
};

const Blog = () => {
  const { slug } = useParams();

  if (slug) {
    return <BlogPost slug={slug} />;
  }

  return <BlogList />;
};

export default Blog;
