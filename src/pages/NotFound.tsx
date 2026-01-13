import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft, Phone, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const popularLinks = [
  { label: "Wood Fences", href: "/wood-fences" },
  { label: "Get Quote", href: "/get-quote" },
  { label: "Our Projects", href: "/projects" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Fence Guides", href: "/fence-guides" },
  { label: "About Us", href: "/about" },
];

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-[120px] md:pt-[140px]">
        <div className="container-custom py-16 md:py-24">
          <div className="max-w-2xl mx-auto text-center">
            {/* 404 Visual */}
            <div className="mb-8">
              <div className="text-8xl md:text-9xl font-bold text-primary/20 mb-4">404</div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Page Not Found
              </h1>
              <p className="text-muted-foreground text-lg mb-8">
                The page you're looking for doesn't exist or has been moved. 
                Let's get you back on track.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link to="/">
                <Button className="bg-primary hover:bg-primary-dark text-primary-foreground font-semibold px-6">
                  <Home className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => window.history.back()}
                className="border-border hover:border-primary/30"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </Button>
            </div>

            {/* Popular Links */}
            <div className="bg-secondary rounded-2xl p-8 text-left">
              <h2 className="text-lg font-bold text-foreground mb-4 text-center">
                Popular Pages
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {popularLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="p-3 bg-card rounded-lg border border-border hover:border-primary/30 hover:shadow-md transition-all text-center"
                  >
                    <span className="font-medium text-foreground hover:text-primary transition-colors">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact CTA */}
            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-muted-foreground mb-4">
                Need help finding something? Give us a call.
              </p>
              <a
                href="tel:+16474174805"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                647-417-4805
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
