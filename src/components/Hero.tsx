 import { Button } from "@/components/ui/button";
 import heroImage from "@/assets/hero-spa.jpg";
 
 const Hero = () => {
   return (
     <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
       {/* Background Image */}
       <div
         className="absolute inset-0 bg-cover bg-center bg-no-repeat"
         style={{ backgroundImage: `url(${heroImage})` }}
       >
         <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
       </div>
 
       {/* Content */}
       <div className="relative z-10 container mx-auto px-6 text-center">
         <div className="max-w-4xl mx-auto space-y-8 animate-fade-up">
           <p className="text-primary tracking-[0.3em] uppercase text-sm md:text-base font-medium">
             Welcome to Serenity Spa
           </p>
           
           <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-tight">
             Experience the Art of
             <span className="block text-gradient-gold mt-2">Pure Relaxation</span>
           </h1>
           
           <p className="text-foreground/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
             Nestled in the heart of Rwanda's thousand hills, discover a sanctuary 
             where ancient healing traditions meet modern luxury.
           </p>
           
           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
             <Button variant="gold" size="xl">
               Book Your Experience
             </Button>
             <Button variant="goldOutline" size="xl">
               Explore Services
             </Button>
           </div>
         </div>
       </div>
 
       {/* Scroll Indicator */}
       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
         <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2">
           <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
         </div>
       </div>
     </section>
   );
 };
 
 export default Hero;