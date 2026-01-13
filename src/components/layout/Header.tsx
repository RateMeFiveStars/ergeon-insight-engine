import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Phone, Menu, X, ChevronDown, Calculator, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const menuItems = [
  {
    title: "Wood Fences",
    href: "/wood-fences",
    submenu: [
      { title: "Privacy Fence", href: "/wood-fences/privacy" },
      { title: "Shadowbox Fence", href: "/wood-fences/shadowbox" },
      { title: "Picket Fence", href: "/wood-fences/picket" },
      { title: "Horizontal Fence", href: "/wood-fences/horizontal" },
      { title: "Cedar Wood Fence", href: "/wood-fences/cedar" },
      { title: "Pressure Treated", href: "/wood-fences/pressure-treated" },
      { title: "Wood Fence Pricing", href: "/wood-fences/pricing" },
    ],
  },
  {
    title: "Gates",
    href: "/gates",
    submenu: [
      { title: "Wood Gates", href: "/gates/wood" },
      { title: "Driveway Gates", href: "/gates/driveway" },
      { title: "Custom Gates", href: "/gates/custom" },
    ],
  },
  {
    title: "Service Areas",
    href: "/service-areas",
    submenu: [
      { title: "Toronto", href: "/service-areas/toronto" },
      { title: "Mississauga", href: "/service-areas/mississauga" },
      { title: "North York", href: "/service-areas/north-york" },
      { title: "Markham", href: "/service-areas/markham" },
      { title: "Vaughan", href: "/service-areas/vaughan" },
      { title: "Scarborough", href: "/service-areas/scarborough" },
      { title: "View All Areas", href: "/service-areas" },
    ],
  },
  {
    title: "Fence Guides",
    href: "/fence-guides",
    submenu: [
      { title: "Fence Types & Designs", href: "/fence-guides/types" },
      { title: "Planning & Installation", href: "/fence-guides/planning" },
      { title: "Pricing & Cost Guides", href: "/fence-guides/pricing" },
      { title: "GTA Fence Laws & Permits", href: "/fence-guides/permits" },
      { title: "Maintenance & Care", href: "/fence-guides/maintenance" },
    ],
  },
  {
    title: "Projects",
    href: "/projects",
  },
  {
    title: "Our Edge",
    href: "/our-edge",
    submenu: [
      { title: "Why Choose Us", href: "/our-edge" },
      { title: "Our Standards", href: "/our-edge/standards" },
      { title: "Warranty", href: "/our-edge/warranty" },
    ],
  },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar - Hidden on scroll for more space */}
      <div className={`bg-nav text-nav-foreground transition-all duration-300 ${isScrolled ? "h-0 overflow-hidden opacity-0" : "h-auto opacity-100"}`}>
        <div className="container-custom flex items-center justify-between py-2 text-sm">
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 text-primary fill-primary" />
              ))}
              <span className="text-text-light ml-1">4.8/5 on Google</span>
            </div>
            <span className="text-text-light/40">|</span>
            <span className="text-text-light">Licensed & Insured · Lifetime Warranty</span>
          </div>
          <a
            href="tel:+16474174805"
            className="flex items-center gap-2 font-semibold hover:text-primary transition-colors"
          >
            <Phone className="w-4 h-4" />
            647-417-4805
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`transition-all duration-300 ${isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-background shadow-md"}`}>
        <div className="container-custom flex items-center justify-between py-3">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={logo} alt="Standard Fencing" className="h-12 md:h-14 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <NavigationMenu disableViewport>
              <NavigationMenuList>
                {menuItems.map((item) => (
                  <NavigationMenuItem key={item.title} className="relative">
                    {item.submenu ? (
                      <>
                        <NavigationMenuTrigger className="bg-transparent hover:bg-secondary text-foreground font-medium text-sm">
                          {item.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid gap-1 p-2 w-48">
                            {item.submenu.map((subItem) => (
                              <li key={subItem.title}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    to={subItem.href}
                                    className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                  >
                                    <div className="text-sm font-medium leading-none">
                                      {subItem.title}
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        className="flex items-center h-10 px-4 text-sm font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {item.title}
                      </Link>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+16474174805"
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
            >
              <div className="w-8 h-8 bg-green-500/10 rounded-full flex items-center justify-center">
                <Phone className="w-4 h-4 text-green-600" />
              </div>
              <span className="hidden xl:inline">647-417-4805</span>
            </a>
            <Link to="/get-quote">
              <Button className="bg-primary hover:bg-primary-dark text-primary-foreground font-semibold px-5 h-11">
                <Calculator className="w-4 h-4 mr-2" />
                Get Instant Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="tel:+16474174805"
              className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white"
              aria-label="Call us"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              className="p-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-background border-t max-h-[70vh] overflow-y-auto">
            <div className="container-custom py-4 space-y-2">
              {menuItems.map((item) => (
                <div key={item.title} className="border-b border-border pb-2">
                  {item.submenu ? (
                    <>
                      <button
                        className="flex items-center justify-between w-full py-3 font-medium text-foreground"
                        onClick={() =>
                          setExpandedItem(expandedItem === item.title ? null : item.title)
                        }
                      >
                        {item.title}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            expandedItem === item.title ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {expandedItem === item.title && (
                        <div className="pl-4 space-y-2 mt-1 mb-2">
                          {item.submenu.map((subItem) => (
                            <Link
                              key={subItem.title}
                              to={subItem.href}
                              className="block py-2 text-muted-foreground hover:text-primary transition-colors"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {subItem.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      className="block py-3 font-medium text-foreground hover:text-primary transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.title}
                    </Link>
                  )}
                </div>
              ))}
              
              {/* Mobile CTA */}
              <div className="pt-4 space-y-3">
                <Link to="/get-quote" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full h-12 bg-primary hover:bg-primary-dark text-primary-foreground font-semibold">
                    <Calculator className="w-5 h-5 mr-2" />
                    Get Instant Quote
                  </Button>
                </Link>
                <p className="text-center text-sm text-muted-foreground">
                  Free estimate in under 2 minutes
                </p>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Sticky CTA - Shows when scrolled */}
      <div className={`lg:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border p-3 z-50 transition-transform duration-300 ${isScrolled ? "translate-y-0" : "translate-y-full"}`}>
        <div className="flex gap-2">
          <a
            href="tel:+16474174805"
            className="flex-1 h-12 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </a>
          <Link to="/get-quote" className="flex-1">
            <Button className="w-full h-12 bg-primary hover:bg-primary-dark text-primary-foreground font-semibold rounded-xl">
              <Calculator className="w-5 h-5 mr-2" />
              Free Quote
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
