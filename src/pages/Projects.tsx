import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Filter, ArrowRight } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import { Button } from "@/components/ui/button";

import privacyFenceImg from "@/assets/projects/privacy-fence.jpg";
import shadowboxFenceImg from "@/assets/projects/shadowbox-fence.jpg";
import drivewayGateImg from "@/assets/projects/driveway-gate.jpg";
import horizontalFenceImg from "@/assets/projects/horizontal-fence.jpg";

const projects = [
  {
    id: 1,
    title: "Modern Privacy Fence",
    location: "Toronto",
    type: "Privacy Fence",
    image: privacyFenceImg,
    specs: { length: "120 ft", height: "6 ft", material: "Cedar" },
    year: 2024,
  },
  {
    id: 2,
    title: "Cedar Shadowbox",
    location: "Mississauga",
    type: "Shadowbox Fence",
    image: shadowboxFenceImg,
    specs: { length: "85 ft", height: "6 ft", material: "Cedar" },
    year: 2024,
  },
  {
    id: 3,
    title: "Custom Driveway Gate",
    location: "Markham",
    type: "Driveway Gate",
    image: drivewayGateImg,
    specs: { length: "14 ft", height: "6 ft", material: "Cedar" },
    year: 2024,
  },
  {
    id: 4,
    title: "Horizontal Slat Fence",
    location: "North York",
    type: "Horizontal Fence",
    image: horizontalFenceImg,
    specs: { length: "95 ft", height: "6 ft", material: "Cedar" },
    year: 2023,
  },
  {
    id: 5,
    title: "Board-on-Board Privacy",
    location: "Vaughan",
    type: "Privacy Fence",
    image: privacyFenceImg,
    specs: { length: "150 ft", height: "6 ft", material: "Pressure Treated" },
    year: 2023,
  },
  {
    id: 6,
    title: "Backyard Transformation",
    location: "Scarborough",
    type: "Privacy Fence",
    image: shadowboxFenceImg,
    specs: { length: "180 ft", height: "6 ft", material: "Cedar" },
    year: 2023,
  },
  {
    id: 7,
    title: "Contemporary Horizontal",
    location: "Richmond Hill",
    type: "Horizontal Fence",
    image: horizontalFenceImg,
    specs: { length: "75 ft", height: "6 ft", material: "Cedar" },
    year: 2024,
  },
  {
    id: 8,
    title: "Double Driveway Gate",
    location: "Oakville",
    type: "Driveway Gate",
    image: drivewayGateImg,
    specs: { length: "16 ft", height: "6 ft", material: "Cedar" },
    year: 2024,
  },
];

const fenceTypes = ["All", "Privacy Fence", "Shadowbox Fence", "Horizontal Fence", "Driveway Gate"];
const locations = ["All", "Toronto", "Mississauga", "Markham", "North York", "Vaughan", "Scarborough", "Richmond Hill", "Oakville"];

const Projects = () => {
  const [typeFilter, setTypeFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");

  const filteredProjects = projects.filter((project) => {
    const typeMatch = typeFilter === "All" || project.type === typeFilter;
    const locationMatch = locationFilter === "All" || project.location === locationFilter;
    return typeMatch && locationMatch;
  });

  return (
    <PageLayout>
      <PageHero
        title="Our Recent Fence Projects"
        subtitle="Portfolio"
        description="Browse our gallery of completed wood fence and gate installations across the Greater Toronto Area. See the quality craftsmanship that sets us apart."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects" },
        ]}
        showCTA={false}
      />

      {/* Filters */}
      <section className="py-6 bg-secondary border-b border-border sticky top-[72px] z-30">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Filter:</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Type:</span>
              {fenceTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    typeFilter === type
                      ? "bg-primary text-primary-foreground"
                      : "bg-background border border-border hover:border-primary/30"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Location:</span>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-3 py-1.5 rounded-lg text-sm font-medium bg-background border border-border focus:border-primary outline-none"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No projects match your filters.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setTypeFilter("All");
                  setLocationFilter("All");
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-xl transition-all cursor-pointer"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                        {project.type}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                      <MapPin className="w-4 h-4" />
                      {project.location}, ON
                    </div>

                    {/* Specs */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="bg-secondary text-xs px-2 py-1 rounded">
                        {project.specs.length}
                      </span>
                      <span className="bg-secondary text-xs px-2 py-1 rounded">
                        {project.specs.height}
                      </span>
                      <span className="bg-secondary text-xs px-2 py-1 rounded">
                        {project.specs.material}
                      </span>
                    </div>

                    <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                      Build Something Similar
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Results Count */}
          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        title="Love What You See?"
        description="Get a free quote to build something similar for your property"
      />
    </PageLayout>
  );
};

export default Projects;
