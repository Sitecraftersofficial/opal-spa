 import { useState, useEffect } from "react";
 import { Button } from "@/components/ui/button";
 import { Menu, X } from "lucide-react";
 
 const Header = () => {
   const [isScrolled, setIsScrolled] = useState(false);
   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
 
   useEffect(() => {
     const handleScroll = () => {
       setIsScrolled(window.scrollY > 50);
     };
     window.addEventListener("scroll", handleScroll);
     return () => window.removeEventListener("scroll", handleScroll);
   }, []);
 
   const navLinks = [
     { href: "#services", label: "Services" },
     { href: "#about", label: "About" },
     { href: "#contact", label: "Contact" },
   ];
 
   return (
     <header
       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
         isScrolled
           ? "bg-background/95 backdrop-blur-md border-b border-border"
           : "bg-transparent"
       }`}
     >
       <div className="container mx-auto px-6 py-4 flex items-center justify-between">
         <a href="#" className="flex items-center gap-2">
           <span className="font-serif text-2xl font-semibold text-gradient-gold">
             Serenity
           </span>
           <span className="text-foreground/80 text-sm tracking-widest uppercase">
             Spa
           </span>
         </a>
 
         {/* Desktop Navigation */}
         <nav className="hidden md:flex items-center gap-8">
           {navLinks.map((link) => (
             <a
               key={link.href}
               href={link.href}
               className="text-foreground/70 hover:text-primary transition-colors duration-300 text-sm tracking-wide uppercase"
             >
               {link.label}
             </a>
           ))}
           <Button variant="gold" size="default">
             Book Now
           </Button>
         </nav>
 
         {/* Mobile Menu Button */}
         <button
           className="md:hidden text-foreground p-2"
           onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
         >
           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
         </button>
       </div>
 
       {/* Mobile Menu */}
       {isMobileMenuOpen && (
         <div className="md:hidden bg-background/98 backdrop-blur-lg border-b border-border">
           <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
             {navLinks.map((link) => (
               <a
                 key={link.href}
                 href={link.href}
                 className="text-foreground/70 hover:text-primary transition-colors duration-300 text-sm tracking-wide uppercase py-2"
                 onClick={() => setIsMobileMenuOpen(false)}
               >
                 {link.label}
               </a>
             ))}
             <Button variant="gold" size="default" className="mt-4">
               Book Now
             </Button>
           </nav>
         </div>
       )}
     </header>
   );
 };
 
 export default Header;