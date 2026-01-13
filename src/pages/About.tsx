import { Link } from "react-router-dom";
import { Shield, Award, Users, MapPin, Phone, Mail, Clock, Star, CheckCircle, Heart, Target, ArrowRight } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import whyChooseUsImg from "@/assets/why-choose-us.jpg";

const values = [
  {
    icon: Shield,
    title: "Transparency",
    description: "Published pricing, detailed quotes, no hidden fees. We believe you deserve to know exactly what you're paying for.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We do what we say, when we say it. Our reputation is built on keeping our promises to every customer.",
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We're not satisfied with 'good enough.' Every fence we build is crafted to our highest standards.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We're your neighbors. We live and work in the GTA, and take pride in beautifying our community.",
  },
];

const milestones = [
  { year: "2021", event: "Founded in North York with a focus on quality over quantity" },
  { year: "2022", event: "Completed 250+ projects and expanded to all GTA regions" },
  { year: "2023", event: "Launched transparent online pricing - an industry first" },
  { year: "2024", event: "Reached 1,000+ completed installations with 4.8-star rating" },
  { year: "2025", event: "Introduced same-day installation and lifetime warranty" },
];

const team = [
  {
    name: "Standard Fencing Team",
    role: "Installation Crew",
    description: "Our experienced installation teams average 10+ years in the fencing industry. Each crew is trained in our quality standards and customer service protocols.",
  },
];

const stats = [
  { value: "1,000+", label: "Fences Built" },
  { value: "4.8★", label: "Average Rating" },
  { value: "50+", label: "Cities Served" },
  { value: "8hrs", label: "Avg. Install Time" },
];

const About = () => {
  return (
    <PageLayout>
      <PageHero
        title="About Standard Fencing"
        subtitle="Our Story"
        description="Toronto-based wood fence specialists since 2021. We focus exclusively on wood fencing, gates, and staining across the Greater Toronto Area."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      {/* Stats */}
      <section className="py-10 bg-primary/5 border-b border-border">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Wood-Only Specialists
              </h2>
              <p className="text-muted-foreground mb-4">
                While other contractors try to do everything, we've chosen to master one thing: wood fencing. 
                This focus allows us to deliver unmatched quality and expertise on every project.
              </p>
              <p className="text-muted-foreground mb-4">
                Founded in 2021, Standard Fencing began with a simple mission: make the fence buying 
                experience transparent, straightforward, and stress-free. Too many homeowners were 
                frustrated by unclear pricing, hidden fees, and unreliable contractors.
              </p>
              <p className="text-muted-foreground mb-6">
                We set out to change that. By publishing our prices, using quality materials, and 
                backing every installation with a lifetime warranty, we've earned the trust of over 
                1,000 GTA families.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/our-edge"
                  className="flex items-center gap-2 text-primary font-semibold hover:underline"
                >
                  Why Choose Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/projects"
                  className="flex items-center gap-2 text-primary font-semibold hover:underline"
                >
                  View Our Work
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src={whyChooseUsImg} 
                alt="Standard Fencing team at work" 
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-card rounded-xl p-6 shadow-lg border border-border hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">Since 2021</div>
                    <div className="text-sm text-muted-foreground">Serving the GTA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
              What We Stand For
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-muted-foreground text-lg">
              These principles guide every decision we make and every fence we build.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all text-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
                Our Journey
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Growing With the GTA
              </h2>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className="flex gap-6 items-start">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                      <span className="text-primary-foreground font-bold">{milestone.year}</span>
                    </div>
                    <div className="bg-card rounded-xl p-6 border border-border flex-1">
                      <p className="text-foreground">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
                The Difference
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                What Sets Us Apart
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-foreground">Wood-Only Focus</span>
                    <p className="text-muted-foreground text-sm">
                      While others spread thin across materials, we've mastered wood fencing.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-foreground">Published Pricing</span>
                    <p className="text-muted-foreground text-sm">
                      Know our prices before you call. No surprises, no haggling.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-foreground">Same-Day Installation</span>
                    <p className="text-muted-foreground text-sm">
                      Most fences completed in one day. Minimal disruption to your life.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-foreground">Lifetime Warranty</span>
                    <p className="text-muted-foreground text-sm">
                      We stand behind every fence forever. If there's an issue, we fix it.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">Licensed & Insured</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-foreground">WSIB Coverage</span>
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-foreground">$2M Liability Insurance</span>
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-foreground">Ontario Licensed</span>
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-foreground">Registered Business</span>
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Get In Touch</h2>
              <p className="text-muted-foreground text-lg">
                Have questions? We're here to help.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <a 
                href="tel:+16474174805" 
                className="group p-8 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all text-center"
              >
                <div className="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500/20 transition-colors">
                  <Phone className="w-7 h-7 text-green-500" />
                </div>
                <h3 className="font-bold text-foreground mb-2">Call Us</h3>
                <p className="text-primary font-semibold">647-417-4805</p>
                <p className="text-sm text-muted-foreground mt-1">Mon-Sat 8am-6pm</p>
              </a>

              <a 
                href="mailto:info@standardfencing.ca" 
                className="group p-8 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all text-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">Email Us</h3>
                <p className="text-primary font-semibold text-sm">info@standardfencing.ca</p>
                <p className="text-sm text-muted-foreground mt-1">We reply within 24 hours</p>
              </a>

              <div className="p-8 bg-card rounded-xl border border-border text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">Location</h3>
                <p className="text-muted-foreground">North York, Ontario</p>
                <p className="text-sm text-muted-foreground mt-1">Serving all of GTA</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner 
        title="Ready to Work With Us?" 
        description="Get your free quote and experience the Standard Fencing difference" 
      />
    </PageLayout>
  );
};

export default About;
