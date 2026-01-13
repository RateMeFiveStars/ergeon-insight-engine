import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import woodGateImg from "@/assets/gates/wood-gate.jpg";
import drivewayGateImg from "@/assets/gates/driveway-gate.jpg";
import customGateImg from "@/assets/gates/custom-gate.jpg";

const gates = [
  {
    title: "Wood Gates",
    description: "Custom wood gates to match your fence style. Starting from $300. Single and double options available.",
    image: woodGateImg,
    href: "/gates/wood",
  },
  {
    title: "Driveway Gates",
    description: "Grand entrance gates for your property. Starting from $600. Manual and automated options.",
    image: drivewayGateImg,
    href: "/gates/driveway",
  },
  {
    title: "Custom Gates",
    description: "Unique designs tailored to your specifications. Gates are usually the same height as the fence, but we can customize.",
    image: customGateImg,
    href: "/gates/custom",
  },
];

export const GatesSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
              Access Solutions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Gates & Entry Systems
            </h2>
          </div>
          <Link
            to="/gates"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            View All Gates
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Gates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gates.map((gate, index) => (
            <Link
              key={gate.title}
              to={gate.href}
              className="group relative rounded-2xl overflow-hidden h-80 card-hover"
            >
              {/* Background Image */}
              <img
                src={gate.image}
                alt={gate.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-wood-stain via-wood-stain/40 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-semibold text-nav-foreground mb-2 group-hover:text-primary transition-colors">
                  {gate.title}
                </h3>
                <p className="text-nav-foreground/80 text-sm mb-4">
                  {gate.description}
                </p>
                <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                  Explore Options
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GatesSection;