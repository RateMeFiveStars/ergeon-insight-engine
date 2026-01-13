import { Shield, Award, FileCheck, Clock, CheckCircle2, BadgeCheck } from "lucide-react";

const LicenseWarrantySection = () => {
  const features = [
    {
      icon: Shield,
      title: "Lifetime Warranty",
      description: "Full coverage on materials and workmanship for as long as you own your home"
    },
    {
      icon: FileCheck,
      title: "Fully Licensed",
      description: "Licensed contractor meeting all Ontario building codes and regulations"
    },
    {
      icon: Award,
      title: "100% Insured",
      description: "Comprehensive liability insurance protecting you and your property"
    },
    {
      icon: Clock,
      title: "15+ Years Experience",
      description: "Trusted expertise serving Toronto & GTA homeowners since 2021"
    }
  ];

  const guarantees = [
    "No hidden fees or surprise charges",
    "Written warranty documentation",
    "Free post-installation inspection",
    "Responsive customer support",
    "Quality materials guaranteed",
    "Professional installation standards"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <BadgeCheck className="w-4 h-4" />
            Your Peace of Mind
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Licensed, Insured & Guaranteed
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We stand behind every fence we build with comprehensive protection and professional accountability
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Warranty Details Card */}
        <div className="bg-card border border-border rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left - Warranty Info */}
            <div className="p-8 lg:p-12">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Our Lifetime Warranty Promise
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Every Standard Fencing installation comes with our comprehensive lifetime warranty. 
                We're committed to your complete satisfaction and stand ready to address any concerns 
                throughout the life of your fence.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-3">
                {guarantees.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Trust Badges */}
            <div className="bg-primary/5 p-8 lg:p-12 flex flex-col justify-center">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
                  <Shield className="w-10 h-10 text-primary" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">
                  100% Protection Guaranteed
                </h4>
                <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                  Your investment is protected from day one with our comprehensive coverage
                </p>
                
                <div className="flex flex-wrap justify-center gap-3">
                  <span className="bg-background border border-border px-4 py-2 rounded-full text-sm font-medium text-foreground">
                    BBB Accredited
                  </span>
                  <span className="bg-background border border-border px-4 py-2 rounded-full text-sm font-medium text-foreground">
                    WSIB Covered
                  </span>
                  <span className="bg-background border border-border px-4 py-2 rounded-full text-sm font-medium text-foreground">
                    Liability Insured
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LicenseWarrantySection;
