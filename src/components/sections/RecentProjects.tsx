import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import privacyFenceImg from "@/assets/projects/privacy-fence.jpg";
import shadowboxFenceImg from "@/assets/projects/shadowbox-fence.jpg";
import drivewayGateImg from "@/assets/projects/driveway-gate.jpg";
import horizontalFenceImg from "@/assets/projects/horizontal-fence.jpg";

const projects = [
  {
    title: "Modern Privacy Fence",
    location: "Toronto, ON",
    type: "Privacy Fence",
    image: privacyFenceImg,
    href: "/projects/1",
  },
  {
    title: "Cedar Shadowbox",
    location: "Mississauga, ON",
    type: "Shadowbox Fence",
    image: shadowboxFenceImg,
    href: "/projects/2",
  },
  {
    title: "Custom Driveway Gate",
    location: "Markham, ON",
    type: "Driveway Gate",
    image: drivewayGateImg,
    href: "/projects/3",
  },
  {
    title: "Horizontal Slat Fence",
    location: "North York, ON",
    type: "Custom Fence",
    image: horizontalFenceImg,
    href: "/projects/4",
  },
];

export const RecentProjects = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
              Our Work
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Recent Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            View Full Gallery
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <Link
              key={project.title}
              to={project.href}
              className="group relative rounded-xl overflow-hidden h-72 card-hover"
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-wood-stain via-wood-stain/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-1 text-nav-foreground/70 text-sm mb-2">
                  <MapPin className="w-3 h-3" />
                  {project.location}
                </div>
                <h3 className="text-lg font-semibold text-nav-foreground mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <span className="text-sm text-primary">{project.type}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentProjects;