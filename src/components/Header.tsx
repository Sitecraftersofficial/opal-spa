import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/logonobg.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#services", label: "Treatments" },
    { href: "#about", label: "Our Story" },
    { href: "#contact", label: "Visit Us" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? "bg-background/85 backdrop-blur-xl border-b border-border/60"
        : "bg-transparent"
        }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        <a href="#" aria-label="Opal Spa" className="flex items-center">
          <img
            src={logo}
            alt="Opal Spa"
            className="h-16 md:h-20 w-24 md:w-32 object-contain"
          />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-foreground after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a href="tel:0787731534" className="btn-ink !py-3 !px-6">
            <Phone className="w-4 h-4" /> Book Now
          </a>
        </nav>

        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border">
          <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 text-foreground/80 hover:text-foreground border-b border-border/50 font-medium"
              >
                {link.label}
              </a>
            ))}
            <a href="tel:0787731534" className="btn-ink mt-2">
              <Phone className="w-4 h-4" /> 0787 731 534
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
