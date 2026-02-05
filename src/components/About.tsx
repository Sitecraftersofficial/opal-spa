 import { Button } from "@/components/ui/button";
 import rwandaImage from "@/assets/rwanda-landscape.jpg";
 
 const About = () => {
   const features = [
     {
       title: "Expert Therapists",
       description: "Our team of certified professionals brings years of expertise.",
     },
     {
       title: "Organic Products",
       description: "We use only the finest natural and locally-sourced ingredients.",
     },
     {
       title: "Serene Environment",
       description: "Escape to tranquility surrounded by Rwanda's natural beauty.",
     },
   ];
 
   return (
     <section id="about" className="py-24 lg:py-32">
       <div className="container mx-auto px-6">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
           {/* Image */}
           <div className="relative order-2 lg:order-1">
             <div className="aspect-[4/3] rounded-lg overflow-hidden">
               <img
                 src={rwandaImage}
                 alt="Rwanda's beautiful hills"
                 className="w-full h-full object-cover"
               />
             </div>
             {/* Decorative elements */}
             <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-primary/30 rounded-lg -z-10" />
             <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-lg -z-10" />
           </div>
 
           {/* Content */}
           <div className="order-1 lg:order-2 space-y-8">
             <div>
               <p className="text-primary tracking-[0.2em] uppercase text-sm mb-4">
                 About Us
               </p>
               <h2 className="font-serif text-3xl md:text-5xl font-medium mb-6">
                 Rooted in Rwanda's <span className="text-gradient-gold">Natural Beauty</span>
               </h2>
               <p className="text-muted-foreground leading-relaxed mb-4">
                 Located in the Land of a Thousand Hills, Serenity Spa draws inspiration 
                 from Rwanda's breathtaking landscapes and rich cultural heritage. Our 
                 sanctuary offers a unique fusion of African wellness traditions and 
                 world-class spa treatments.
               </p>
               <p className="text-muted-foreground leading-relaxed">
                 Every element of your experience—from our handcrafted treatments to our 
                 locally-sourced botanicals—reflects our deep connection to this remarkable land.
               </p>
             </div>
 
             {/* Features */}
             <div className="grid gap-6">
               {features.map((feature, index) => (
                 <div
                   key={feature.title}
                   className="flex items-start gap-4"
                 >
                   <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                     <span className="text-primary font-serif text-lg">{index + 1}</span>
                   </div>
                   <div>
                     <h3 className="font-medium mb-1">{feature.title}</h3>
                     <p className="text-muted-foreground text-sm">{feature.description}</p>
                   </div>
                 </div>
               ))}
             </div>
 
             <Button variant="gold" size="lg">
               Learn More About Us
             </Button>
           </div>
         </div>
       </div>
     </section>
   );
 };
 
 export default About;