import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Michael Thompson",
    location: "Toronto, ON",
    rating: 5,
    text: "Standard Fencing exceeded all expectations. The team was professional, punctual, and the quality of workmanship is outstanding. Our new privacy fence looks amazing!",
    date: "2 weeks ago",
    avatar: "MT",
  },
  {
    name: "Sarah Mitchell",
    location: "Mississauga, ON",
    rating: 5,
    text: "From quote to installation, everything was seamless. They helped us choose the perfect shadowbox style for our property line. Highly recommend!",
    date: "1 month ago",
    avatar: "SM",
  },
  {
    name: "David Chen",
    location: "Markham, ON",
    rating: 5,
    text: "Great value for the quality. The cedar fence they installed is beautiful and the attention to detail is impressive. Will definitely use them again.",
    date: "3 weeks ago",
    avatar: "DC",
  },
  {
    name: "Jennifer Brown",
    location: "North York, ON",
    rating: 5,
    text: "Professional from start to finish. They handled all the permit requirements and completed the job ahead of schedule. Very happy with our new fence!",
    date: "1 month ago",
    avatar: "JB",
  },
];

const platforms = [
  { name: "Google", rating: 4.4, reviews: 106 },
  { name: "HomeStars", rating: 4.8, reviews: 50 },
  { name: "Yelp", rating: 4.5, reviews: 25 },
];

export const ReviewsSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
            Customer Reviews
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it. See what homeowners across the GTA
            are saying about their experience with Standard Fencing.
          </p>
        </div>

        {/* Platform Ratings */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {platforms.map((platform) => (
            <div
              key={platform.name}
              className="bg-background rounded-xl px-6 py-4 shadow-sm border border-border flex items-center gap-4"
            >
              <div>
                <div className="font-semibold text-foreground">{platform.name}</div>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="font-medium text-foreground">{platform.rating}</span>
                  <span className="text-muted-foreground">({platform.reviews} reviews)</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="bg-background rounded-xl p-6 shadow-sm border border-border card-hover"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-primary/20 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted-foreground text-sm mb-6 line-clamp-4">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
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
      </div>
    </section>
  );
};

export default ReviewsSection;