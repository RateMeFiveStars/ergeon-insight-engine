import { Link } from "react-router-dom";
import { Shield, Award, Clock, Users, CheckCircle, Star, ArrowRight, Wrench, Leaf, FileCheck, Target } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import whyChooseUsImg from "@/assets/why-choose-us.jpg";

const pillars = [
  {
    icon: Shield,
    title: "Transparency",
    description: "Published pricing, detailed quotes, no hidden fees. Know exactly what you're paying for before we start.",
    points: ["Published price ranges", "Line-item quotes", "No surprise charges", "Upfront about everything"],
  },
  {
    icon: Clock,
    title: "Speed",
    description: "Fast quotes, quick scheduling, same-day installation. We respect your time at every step.",
    points: ["Quotes in 2 minutes", "Fast scheduling", "8-hour installation", "Minimal disruption"],
  },
  {
    icon: Wrench,
    title: "Craftsmanship",
    description: "Professional installation by experienced crews. Every fence built to our exacting standards.",
    points: ["15+ years experience", "Trained crews", "Quality materials", "Attention to detail"],
  },
  {
    icon: FileCheck,
    title: "Warranty",
    description: "Lifetime warranty on workmanship. We stand behind every fence we build, period.",
    points: ["Lifetime warranty", "Written guarantee", "Responsive support", "Free follow-ups"],
  },
];

const standards = [
  { title: "Premium Materials Only", description: "We use only grade-A cedar and properly treated lumber" },
  { title: "Deep Post Setting", description: "All posts set in concrete at proper depth for stability" },
  { title: "Proper Spacing", description: "Consistent board spacing for uniform appearance" },
  { title: "Level Installation", description: "Every fence line is checked for level and plumb" },
  { title: "Clean Job Sites", description: "We remove all debris and leave your yard clean" },
  { title: "Final Walk-Through", description: "We review the installation with you before leaving" },
];

const lifestyles = [
  {
    icon: Users,
    title: "Families with Kids",
    description: "Create a safe, enclosed backyard for children to play. Full privacy fences keep kids in view and strangers out.",
    recommendation: "Board-on-board or Privacy fence",
  },
  {
    icon: Target,
    title: "Pet Owners",
    description: "Keep your furry friends safely contained. No-gap designs prevent escapes and keep wildlife out.",
    recommendation: "Board-on-board fence with self-closing gate",
  },
  {
    icon: Leaf,
    title: "Privacy Seekers",
    description: "Enjoy your backyard without prying eyes. Our full-height privacy options block views from all sides.",
    recommendation: "6ft Privacy or Board-on-board fence",
  },
  {
    icon: Award,
    title: "Design Lovers",
    description: "Make a statement with a fence that complements your home's architecture and enhances curb appeal.",
    recommendation: "Horizontal fence or Custom design",
  },
];

const testimonials = [
  {
    text: "From the first call to the final walk-through, everything was professional. The fence looks amazing and was installed in just one day!",
    author: "Michael T.",
    location: "Toronto",
  },
  {
    text: "Standard Fencing was transparent about pricing from the start. No surprises, just quality work. Highly recommend!",
    author: "Sarah M.",
    location: "Mississauga",
  },
  {
    text: "We got quotes from 5 companies. Standard Fencing wasn't the cheapest, but the value and quality were clearly the best.",
    author: "David C.",
    location: "Markham",
  },
];

const OurEdge = () => {
  return (
    <PageLayout>
      <PageHero
        title="Why Choose Standard Fencing?"
        subtitle="Our Edge"
        description="We're not just another fence company. We're wood-only specialists who've built our reputation on transparency, quality, and customer satisfaction."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Edge" },
        ]}
        backgroundImage={whyChooseUsImg}
      />

      {/* 4 Pillars */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The 4 Pillars of Our Service
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything we do is built on these four core principles
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                  <pillar.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{pillar.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{pillar.description}</p>
                <ul className="space-y-2">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Standards */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
                Quality Assurance
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Installation Standards
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Every fence we build follows our strict quality checklist. 
                These aren't just guidelines—they're requirements for every project.
              </p>

              <div className="space-y-4">
                {standards.map((standard) => (
                  <div key={standard.title} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-foreground">{standard.title}</span>
                      <p className="text-muted-foreground text-sm">{standard.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src={whyChooseUsImg}
                alt="Professional fence installation"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-6 shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">4.8/5</div>
                    <div className="text-sm text-muted-foreground">100+ Reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fence by Lifestyle */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Fence Solutions by Lifestyle
            </h2>
            <p className="text-muted-foreground text-lg">
              Different needs require different solutions. Here's what we recommend based on your priorities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {lifestyles.map((item) => (
              <div
                key={item.title}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{item.description}</p>
                <div className="pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Recommended:</span>
                  <p className="text-primary font-medium text-sm mt-1">{item.recommendation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Customers Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border border-border">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold">{testimonial.author[0]}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/projects"
              className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
            >
              See Our Work
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="Experience the Standard Fencing Difference"
        description="Get your free quote and see why customers choose us"
      />
    </PageLayout>
  );
};

export default OurEdge;
