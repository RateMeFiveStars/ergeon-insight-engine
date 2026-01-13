import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import privacyFenceImg from "@/assets/fences/privacy-fence.jpg";
import shadowboxFenceImg from "@/assets/fences/shadowbox-fence.jpg";
import picketFenceImg from "@/assets/fences/picket-fence.jpg";
import horizontalFenceImg from "@/assets/fences/horizontal-fence.jpg";

const fenceStyles = [
  {
    title: "Board-on-Board",
    description: "Complete privacy with overlapping boards on both sides. Looks clean and solid from inside and outside.",
    image: privacyFenceImg,
    href: "/wood-fences/privacy",
    price: "From $50/ft",
  },
  {
    title: "Basic Privacy Fence",
    description: "Classic solid privacy fencing. Perfect for backyards and pool areas requiring full privacy.",
    image: shadowboxFenceImg,
    href: "/wood-fences/shadowbox",
    price: "From $55/ft",
  },
  {
    title: "Shadowbox Fence",
    description: "Partial privacy with airflow. Looks the same from both sides - ideal for shared property lines.",
    image: picketFenceImg,
    href: "/wood-fences/picket",
    price: "From $57/ft",
  },
  {
    title: "Horizontal Fence",
    description: "Modern, contemporary design with horizontal slats. Perfect for modern homes.",
    image: horizontalFenceImg,
    href: "/wood-fences/custom",
    price: "From $85/ft",
  },
];

export const WoodFenceStyles = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
            Wood Fence Installation
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Popular Wood Fence Styles
          </h2>
          <p className="text-muted-foreground text-lg">
            Our wood fences are built to the highest standards using proven construction methods. 
            Backed by our lifetime warranty and professional craftsmanship.
          </p>
        </div>

        {/* Fence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {fenceStyles.map((style, index) => (
            <Link
              key={style.title}
              to={style.href}
              className="group bg-card rounded-xl overflow-hidden shadow-md card-hover border border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={style.image}
                  alt={style.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wood-stain/60 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full">
                    {style.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {style.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {style.description}
                </p>
                <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-10">
          <Link
            to="/wood-fences"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            View All Fence Styles
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WoodFenceStyles;