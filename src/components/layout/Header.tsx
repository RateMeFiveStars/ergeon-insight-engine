import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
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
      { title: "Cedar Wood Fence", href: "/wood-fences/cedar" },
      { title: "Pressure Treated", href: "/wood-fences/pressure-treated" },
      { title: "Custom Wood Fence", href: "/wood-fences/custom" },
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
    title: "Learning Hub",
    href: "/learning-hub",
    submenu: [
      { title: "Fence Types & Designs", href: "/learning-hub/types" },
      { title: "Planning & Installation", href: "/learning-hub/planning" },
      { title: "Pricing & Cost Guides", href: "/learning-hub/pricing" },
      { title: "GTA Fence Laws & Permits", href: "/learning-hub/permits" },
      { title: "Maintenance & Care", href: "/learning-hub/maintenance" },
    ],
  },
  {
    title: "Projects",
    href: "/projects",
    submenu: [
      { title: "By Location", href: "/projects/by-location" },
      { title: "By Fence Type", href: "/projects/by-type" },
      { title: "View All Projects", href: "/projects" },
    ],
  },
  {
    title: "About",
    href: "/about",
    submenu: [
      { title: "About Us", href: "/about" },
      { title: "Why Choose Us", href: "/about/why-us" },
      { title: "Careers", href: "/about/careers" },
    ],
  },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-nav text-nav-foreground">
        <div className="container-custom flex items-center justify-between py-2 text-sm">
          <div className="flex items-center gap-4">
            <span className="text-text-light">Licensed & Insured · Lifetime Warranty · 15+ Years Experience</span>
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
      <nav className="bg-background shadow-md">
        <div className="container-custom flex items-center justify-between py-3">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={logo} alt="Standard Fencing" className="h-14 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <NavigationMenu disableViewport>
              <NavigationMenuList>
                {menuItems.map((item) => (
                  <NavigationMenuItem key={item.title} className="relative">
                    <NavigationMenuTrigger className="bg-transparent hover:bg-secondary text-foreground font-medium">
                      {item.title}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid gap-1">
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
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Button className="bg-primary hover:bg-primary-dark text-primary-foreground font-semibold px-6">
              Get Instant Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-background border-t">
            <div className="container-custom py-4 space-y-2">
              {menuItems.map((item) => (
                <div key={item.title} className="border-b border-border pb-2">
                  <button
                    className="flex items-center justify-between w-full py-2 font-medium text-foreground"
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
                    <div className="pl-4 space-y-2 mt-2">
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
                </div>
              ))}
              <Button className="w-full bg-primary hover:bg-primary-dark text-primary-foreground font-semibold mt-4">
                Get Instant Quote
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;