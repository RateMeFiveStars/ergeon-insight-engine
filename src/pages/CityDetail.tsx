import { useParams, Link } from "react-router-dom";
import { ArrowRight, Check, Star, Shield, Clock, MapPin, Phone, ArrowLeft } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import { Button } from "@/components/ui/button";
import privacyFenceImg from "@/assets/fences/privacy-fence.jpg";
import horizontalFenceImg from "@/assets/fences/horizontal-fence.jpg";
import shadowboxFenceImg from "@/assets/fences/shadowbox-fence.jpg";

const citiesData: Record<string, {
  name: string;
  description: string;
  stats: { projects: number; rating: number; years: number };
  neighborhoods: string[];
  permits: { required: string; height: string; setback: string; contact: string };
  popularStyles: string[];
  testimonial: { text: string; author: string; neighborhood: string };
  nearbyAreas: string[];
}> = {
  "toronto": {
    name: "Toronto",
    description: "As Toronto's trusted wood fence specialists, we've installed over 150 fences across the city's diverse neighborhoods. From Victorian homes in Cabbagetown to modern builds in Liberty Village, we understand Toronto's unique architectural styles and municipal requirements.",
    stats: { projects: 156, rating: 4.9, years: 15 },
    neighborhoods: ["North York", "Scarborough", "Etobicoke", "East York", "York", "Downtown", "Beaches", "High Park", "Leaside", "Rosedale"],
    permits: {
      required: "Generally not required for fences under 2m",
      height: "2m (6.5 ft) maximum without permit",
      setback: "On property line with neighbor consent",
      contact: "311 Toronto or toronto.ca/building-permits",
    },
    popularStyles: ["Board-on-Board", "Horizontal", "Privacy"],
    testimonial: {
      text: "They installed a beautiful board-on-board fence around our backyard in just one day. The team was professional and the quality is outstanding.",
      author: "Michael T.",
      neighborhood: "High Park",
    },
    nearbyAreas: ["mississauga", "north-york", "scarborough", "markham"],
  },
  "mississauga": {
    name: "Mississauga",
    description: "Mississauga's premier wood fence contractor with extensive experience in neighborhoods from Port Credit to Streetsville. We understand the city's suburban landscapes and deliver fences that enhance your property while meeting all local requirements.",
    stats: { projects: 89, rating: 4.8, years: 12 },
    neighborhoods: ["Port Credit", "Streetsville", "Clarkson", "Erin Mills", "Meadowvale", "Square One", "Cooksville", "Lorne Park"],
    permits: {
      required: "Not required for fences under 2m in most zones",
      height: "2m (6.5 ft) maximum for rear yards",
      setback: "Must not obstruct sight lines at corners",
      contact: "311 Mississauga or mississauga.ca/permits",
    },
    popularStyles: ["Privacy", "Board-on-Board", "Shadowbox"],
    testimonial: {
      text: "Outstanding work on our privacy fence in Erin Mills. They handled everything from permit questions to final installation.",
      author: "Jennifer L.",
      neighborhood: "Erin Mills",
    },
    nearbyAreas: ["toronto", "oakville", "brampton", "burlington"],
  },
  "north-york": {
    name: "North York",
    description: "North York's go-to fence experts with deep knowledge of the area's diverse communities. From the stately homes of Bridle Path to family neighborhoods in Willowdale, we deliver quality fencing tailored to each property's unique character.",
    stats: { projects: 124, rating: 4.9, years: 14 },
    neighborhoods: ["Willowdale", "Don Mills", "Bayview Village", "Bridle Path", "Downsview", "Jane & Finch", "Bathurst Manor"],
    permits: {
      required: "Toronto bylaw applies - under 2m no permit",
      height: "2m (6.5 ft) maximum standard",
      setback: "Follow Toronto fence bylaw",
      contact: "311 Toronto",
    },
    popularStyles: ["Board-on-Board", "Privacy", "Horizontal"],
    testimonial: {
      text: "The horizontal fence they built completely transformed our backyard. Modern, clean, and exactly what we wanted.",
      author: "David K.",
      neighborhood: "Bayview Village",
    },
    nearbyAreas: ["toronto", "markham", "vaughan", "richmond-hill"],
  },
  "markham": {
    name: "Markham",
    description: "Serving Markham's growing communities with premium wood fencing solutions. From established neighborhoods in Unionville to new developments in Cornell, we deliver lasting quality that enhances your property's value.",
    stats: { projects: 67, rating: 4.8, years: 10 },
    neighborhoods: ["Unionville", "Cornell", "Markham Village", "Thornhill", "Milliken", "Berczy", "Cachet"],
    permits: {
      required: "Check with city for specific requirements",
      height: "2m generally permitted",
      setback: "Property line placement common",
      contact: "905-477-7000 or markham.ca",
    },
    popularStyles: ["Privacy", "Board-on-Board", "Shadowbox"],
    testimonial: {
      text: "Great experience from quote to completion. Our fence in Unionville looks beautiful and was done ahead of schedule.",
      author: "Sarah M.",
      neighborhood: "Unionville",
    },
    nearbyAreas: ["north-york", "richmond-hill", "vaughan", "scarborough"],
  },
  "vaughan": {
    name: "Vaughan",
    description: "Vaughan's trusted fence specialists serving Woodbridge, Maple, Kleinburg, and Concord. We understand the city's mix of established neighborhoods and new communities, delivering fencing that meets modern standards.",
    stats: { projects: 78, rating: 4.8, years: 11 },
    neighborhoods: ["Woodbridge", "Maple", "Kleinburg", "Concord", "Thornhill Woods", "Vellore Village"],
    permits: {
      required: "Generally not required under 2m",
      height: "2m maximum for residential",
      setback: "Must not obstruct sight triangles",
      contact: "905-832-2281 or vaughan.ca",
    },
    popularStyles: ["Board-on-Board", "Privacy", "Horizontal"],
    testimonial: {
      text: "Professional team that delivered a stunning board-on-board fence. Neighbors are already asking for their contact!",
      author: "Tony P.",
      neighborhood: "Woodbridge",
    },
    nearbyAreas: ["north-york", "richmond-hill", "markham", "brampton"],
  },
  "scarborough": {
    name: "Scarborough",
    description: "Scarborough's local fence experts with years of experience across the diverse community. From Guildwood to Agincourt, we deliver quality fencing that stands up to the test of time.",
    stats: { projects: 92, rating: 4.7, years: 13 },
    neighborhoods: ["Guildwood", "Agincourt", "Malvern", "Birch Cliff", "Cliffside", "Woburn", "Morningside"],
    permits: {
      required: "Toronto bylaw applies",
      height: "2m (6.5 ft) without permit",
      setback: "Standard Toronto requirements",
      contact: "311 Toronto",
    },
    popularStyles: ["Privacy", "Board-on-Board", "Shadowbox"],
    testimonial: {
      text: "Replaced our old fence with a new privacy fence. Looks amazing and the team was respectful of our property.",
      author: "Linda W.",
      neighborhood: "Agincourt",
    },
    nearbyAreas: ["toronto", "markham", "pickering", "ajax"],
  },
  "brampton": {
    name: "Brampton",
    description: "Brampton's reliable fence contractor serving families across the Flower City. From Bramalea to Heart Lake, we build fences that protect what matters most while enhancing your curb appeal.",
    stats: { projects: 45, rating: 4.8, years: 8 },
    neighborhoods: ["Bramalea", "Heart Lake", "Castlemore", "Springdale", "Snelgrove", "Downtown Brampton"],
    permits: {
      required: "Check zoning requirements",
      height: "2m standard maximum",
      setback: "Varies by zone",
      contact: "311 Brampton or brampton.ca",
    },
    popularStyles: ["Privacy", "Board-on-Board", "Shadowbox"],
    testimonial: {
      text: "Great value and excellent craftsmanship. Our backyard is now completely private thanks to their team.",
      author: "Raj P.",
      neighborhood: "Castlemore",
    },
    nearbyAreas: ["mississauga", "vaughan", "caledon", "georgetown"],
  },
  "richmond-hill": {
    name: "Richmond Hill",
    description: "Richmond Hill's premium fence specialists delivering quality craftsmanship to the community. From Oak Ridges to Elgin Mills, we understand the expectations of homeowners in this beautiful town.",
    stats: { projects: 38, rating: 4.9, years: 9 },
    neighborhoods: ["Oak Ridges", "Elgin Mills", "Mill Pond", "Jefferson", "Bayview Hill"],
    permits: {
      required: "Generally not required under 2m",
      height: "2m residential maximum",
      setback: "Standard setback rules apply",
      contact: "905-771-8800 or richmondhill.ca",
    },
    popularStyles: ["Board-on-Board", "Horizontal", "Privacy"],
    testimonial: {
      text: "Beautiful horizontal fence that perfectly complements our modern home. Highly recommend!",
      author: "Chris L.",
      neighborhood: "Oak Ridges",
    },
    nearbyAreas: ["markham", "vaughan", "north-york", "aurora"],
  },
  "oakville": {
    name: "Oakville",
    description: "Oakville's trusted fence professionals serving the town's distinguished neighborhoods. From Bronte to Glen Abbey, we deliver premium wood fencing that matches the quality of your home.",
    stats: { projects: 32, rating: 4.9, years: 10 },
    neighborhoods: ["Bronte", "Glen Abbey", "River Oaks", "Clearview", "Uptown Core", "Old Oakville"],
    permits: {
      required: "Check with town planning",
      height: "2m maximum typical",
      setback: "Standard requirements",
      contact: "905-845-6601 or oakville.ca",
    },
    popularStyles: ["Horizontal", "Board-on-Board", "Custom"],
    testimonial: {
      text: "The custom fence they designed for our property is a work of art. Worth every penny.",
      author: "Patricia H.",
      neighborhood: "Bronte",
    },
    nearbyAreas: ["mississauga", "burlington", "milton", "toronto"],
  },
  "burlington": {
    name: "Burlington",
    description: "Burlington's local fence experts with extensive experience in the lakeside community. From Aldershot to Tyandaga, we build fences that enhance your property and withstand lake-effect weather.",
    stats: { projects: 28, rating: 4.8, years: 8 },
    neighborhoods: ["Aldershot", "Tyandaga", "Brant Hills", "Orchard", "Roseland", "Downtown Burlington"],
    permits: {
      required: "Check specific requirements",
      height: "2m standard maximum",
      setback: "Standard city requirements",
      contact: "905-335-7600 or burlington.ca",
    },
    popularStyles: ["Privacy", "Board-on-Board", "Shadowbox"],
    testimonial: {
      text: "Fast, professional, and quality work. Our new fence looks fantastic.",
      author: "Mark S.",
      neighborhood: "Tyandaga",
    },
    nearbyAreas: ["oakville", "hamilton", "milton", "mississauga"],
  },
};

const CityDetail = () => {
  const { city } = useParams();
  const cityData = city ? citiesData[city as keyof typeof citiesData] : null;

  if (!cityData) {
    return (
      <PageLayout>
        <div className="section-padding bg-background">
          <div className="container-custom text-center py-20">
            <h1 className="text-3xl font-bold text-foreground mb-4">Area Not Found</h1>
            <p className="text-muted-foreground mb-6">We may not serve this area yet, or the page doesn't exist.</p>
            <Link to="/service-areas">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                View All Service Areas
              </Button>
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  const nearbyAreas = cityData.nearbyAreas
    .map(slug => citiesData[slug] ? { slug, name: citiesData[slug].name } : null)
    .filter(Boolean) as { slug: string; name: string }[];

  return (
    <PageLayout>
      <PageHero
        title={`Wood Fence Installation in ${cityData.name}`}
        subtitle="Local Service"
        description={cityData.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-areas" },
          { label: cityData.name },
        ]}
      />

      {/* Stats Bar */}
      <section className="py-8 bg-primary/5 border-b border-border">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{cityData.stats.projects}+</div>
              <div className="text-sm text-muted-foreground">Projects in {cityData.name}</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Star className="w-6 h-6 text-primary fill-primary" />
                <span className="text-3xl font-bold text-primary">{cityData.stats.rating}</span>
              </div>
              <div className="text-sm text-muted-foreground">Customer Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{cityData.stats.years}+</div>
              <div className="text-sm text-muted-foreground">Years Serving {cityData.name}</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Clock className="w-6 h-6 text-primary" />
                <span className="text-3xl font-bold text-primary">1</span>
              </div>
              <div className="text-sm text-muted-foreground">Day Installation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-10">
              {/* Neighborhoods */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Neighborhoods We Serve in {cityData.name}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {cityData.neighborhoods.map((neighborhood) => (
                    <span
                      key={neighborhood}
                      className="bg-secondary text-foreground px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {neighborhood}
                    </span>
                  ))}
                </div>
              </div>

              {/* Popular Styles */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Popular Fence Styles in {cityData.name}
                </h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { name: "Board-on-Board", img: privacyFenceImg, slug: "board-on-board" },
                    { name: "Horizontal", img: horizontalFenceImg, slug: "horizontal" },
                    { name: "Privacy", img: shadowboxFenceImg, slug: "privacy" },
                  ].filter(s => cityData.popularStyles.includes(s.name)).map((style) => (
                    <Link
                      key={style.slug}
                      to={`/wood-fences/${style.slug}`}
                      className="group relative rounded-xl overflow-hidden h-40"
                    >
                      <img
                        src={style.img}
                        alt={style.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <span className="text-white font-semibold">{style.name}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Permit Info */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  {cityData.name} Fence Permit Information
                </h2>
                <div className="bg-card rounded-xl border border-border p-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-foreground">Permit Required:</span>
                        <span className="text-muted-foreground ml-2">{cityData.permits.required}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-foreground">Height Limit:</span>
                        <span className="text-muted-foreground ml-2">{cityData.permits.height}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-foreground">Setback:</span>
                        <span className="text-muted-foreground ml-2">{cityData.permits.setback}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-foreground">Contact:</span>
                        <span className="text-muted-foreground ml-2">{cityData.permits.contact}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 pt-4 border-t border-border">
                    * We handle permit applications as part of our service when required.
                  </p>
                </div>
              </div>

              {/* Testimonial */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  What {cityData.name} Homeowners Say
                </h2>
                <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                    ))}
                  </div>
                  <blockquote className="text-lg text-foreground italic mb-4">
                    "{cityData.testimonial.text}"
                  </blockquote>
                  <div className="text-muted-foreground">
                    — {cityData.testimonial.author}, {cityData.testimonial.neighborhood}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <div className="bg-primary/10 rounded-xl p-6 border border-primary/20 sticky top-24">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Get Your Free Quote
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Professional wood fence installation in {cityData.name}
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Free site visit & consultation</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Same-day installation available</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Lifetime workmanship warranty</span>
                  </li>
                </ul>
                <Link to="/get-quote">
                  <Button className="w-full bg-primary hover:bg-primary-dark text-primary-foreground">
                    Get Instant Quote
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              {/* Nearby Areas */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="text-lg font-bold text-foreground mb-4">
                  We Also Serve Nearby
                </h3>
                <div className="space-y-2">
                  {nearbyAreas.map((area) => (
                    <Link
                      key={area.slug}
                      to={`/service-areas/${area.slug}`}
                      className="flex items-center justify-between p-3 bg-secondary rounded-lg hover:bg-primary/10 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="font-medium text-foreground">{area.name}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Trust Signals */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="text-lg font-bold text-foreground mb-4">Why Choose Us</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-primary" />
                    <span className="text-sm text-foreground">Licensed & Insured</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-primary" />
                    <span className="text-sm text-foreground">100+ 5-Star Reviews</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-sm text-foreground">Same-Day Installation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title={`Ready to Build Your Fence in ${cityData.name}?`}
        description="Get your free, no-obligation quote today"
      />
    </PageLayout>
  );
};

export default CityDetail;
