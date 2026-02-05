 import { Instagram, Facebook, Twitter } from "lucide-react";
 
 const Footer = () => {
   const socialLinks = [
     { icon: Instagram, href: "#", label: "Instagram" },
     { icon: Facebook, href: "#", label: "Facebook" },
     { icon: Twitter, href: "#", label: "Twitter" },
   ];
 
   const footerLinks = [
     { href: "#services", label: "Services" },
     { href: "#about", label: "About" },
     { href: "#contact", label: "Contact" },
     { href: "#", label: "Privacy Policy" },
   ];
 
   return (
     <footer className="border-t border-border py-12 lg:py-16">
       <div className="container mx-auto px-6">
         <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
           {/* Logo */}
           <div className="flex items-center gap-2">
             <span className="font-serif text-2xl font-semibold text-gradient-gold">
               Serenity
             </span>
             <span className="text-foreground/80 text-sm tracking-widest uppercase">
               Spa
             </span>
           </div>
 
           {/* Links */}
           <nav className="flex flex-wrap items-center justify-center gap-6 lg:gap-8">
             {footerLinks.map((link) => (
               <a
                 key={link.label}
                 href={link.href}
                 className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
               >
                 {link.label}
               </a>
             ))}
           </nav>
 
           {/* Social Links */}
           <div className="flex items-center gap-4">
             {socialLinks.map((social) => (
               <a
                 key={social.label}
                 href={social.href}
                 className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
                 aria-label={social.label}
               >
                 <social.icon className="w-4 h-4" />
               </a>
             ))}
           </div>
         </div>
 
         {/* Copyright */}
         <div className="mt-12 pt-8 border-t border-border text-center">
           <p className="text-muted-foreground text-sm">
             © 2026 Serenity Spa. All rights reserved. Kigali, Rwanda.
           </p>
         </div>
       </div>
     </footer>
   );
 };
 
 export default Footer;