import { Shield, Award, Users, MapPin, Phone, Mail } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import whyChooseUsImg from "@/assets/why-choose-us.jpg";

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

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Wood-Only Specialists</h2>
              <p className="text-muted-foreground mb-4">
                While other contractors try to do everything, we've chosen to master one thing: wood fencing. 
                This focus allows us to deliver unmatched quality and expertise on every project.
              </p>
              <p className="text-muted-foreground mb-6">
                Founded in 2021, Standard Fencing has grown through word-of-mouth referrals from satisfied 
                customers across the GTA. Our commitment to transparent pricing, quality craftsmanship, 
                and exceptional service has earned us a 4.8-star rating from over 100 customers.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-secondary rounded-xl">
                  <div className="text-2xl font-bold text-primary">1,000+</div>
                  <div className="text-sm text-muted-foreground">Fences Built</div>
                </div>
                <div className="text-center p-4 bg-secondary rounded-xl">
                  <div className="text-2xl font-bold text-primary">4.8★</div>
                  <div className="text-sm text-muted-foreground">Avg Rating</div>
                </div>
                <div className="text-center p-4 bg-secondary rounded-xl">
                  <div className="text-2xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Cities Served</div>
                </div>
              </div>
            </div>
            <img src={whyChooseUsImg} alt="Standard Fencing team" className="rounded-2xl shadow-xl" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-8">Contact Us</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              <a href="tel:+16474174805" className="p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-all">
                <Phone className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="font-semibold text-foreground">647-417-4805</div>
              </a>
              <a href="mailto:info@standardfencing.ca" className="p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-all">
                <Mail className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="font-semibold text-foreground">info@standardfencing.ca</div>
              </a>
              <div className="p-6 bg-card rounded-xl border border-border">
                <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="font-semibold text-foreground">North York, ON</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title="Ready to Work With Us?" description="Get your free quote today" />
    </PageLayout>
  );
};

export default About;
