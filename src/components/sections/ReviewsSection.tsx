import { Star, Quote, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    name: "Michael Thompson",
    location: "Toronto, ON",
    rating: 5,
    text: "Standard Fencing exceeded all expectations. The team was professional, punctual, and the quality of workmanship is outstanding. Our new privacy fence looks amazing!",
    date: "2 weeks ago",
    avatar: "MT",
    verified: true,
  },
  {
    name: "Sarah Mitchell",
    location: "Mississauga, ON",
    rating: 5,
    text: "From quote to installation, everything was seamless. They helped us choose the perfect shadowbox style for our property line. Highly recommend!",
    date: "1 month ago",
    avatar: "SM",
    verified: true,
  },
  {
    name: "David Chen",
    location: "Markham, ON",
    rating: 5,
    text: "Great value for the quality. The cedar fence they installed is beautiful and the attention to detail is impressive. Will definitely use them again.",
    date: "3 weeks ago",
    avatar: "DC",
    verified: true,
  },
  {
    name: "Jennifer Brown",
    location: "North York, ON",
    rating: 5,
    text: "Professional from start to finish. They handled all the permit requirements and completed the job ahead of schedule. Very happy with our new fence!",
    date: "1 month ago",
    avatar: "JB",
    verified: true,
  },
];

const platforms = [
  { name: "Google", rating: 4.8, reviews: 106, logo: "G" },
  { name: "HomeStars", rating: 4.8, reviews: 50, logo: "★" },
  { name: "Yelp", rating: 4.5, reviews: 25, logo: "Y" },
];

export const ReviewsSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header with Trust Badges */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
            Customer Reviews
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trusted by <span className="text-primary">100+</span> GTA Homeowners
          </h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it. See what homeowners across the GTA
            are saying about their experience with Standard Fencing.
          </p>
        </div>

        {/* Platform Ratings - Trust Signals */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              href="#"
              className="bg-background rounded-xl px-5 py-4 shadow-sm border border-border hover:border-primary/30 hover:shadow-md transition-all flex items-center gap-4 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-xl font-bold text-primary">
                {platform.logo}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground">{platform.name}</span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(platform.rating)
                            ? "fill-primary text-primary"
                            : "fill-muted text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-medium text-foreground">{platform.rating}</span>
                  <span className="text-muted-foreground">({platform.reviews})</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-background rounded-xl p-5 shadow-sm border border-border hover:border-primary/20 hover:shadow-md transition-all"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-primary/20 mb-3" />

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                {review.verified && (
                  <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                    Verified
                  </span>
                )}
              </div>

              {/* Text */}
              <p className="text-muted-foreground text-sm mb-5 line-clamp-4 leading-relaxed">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold text-sm">{review.avatar}</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{review.name}</div>
                  <div className="text-muted-foreground text-xs">{review.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Reviews CTA */}
        <div className="text-center mt-10">
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            Read All 100+ Reviews
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
