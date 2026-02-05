 import massageSwedish from "@/assets/massage-swedish.jpg";
 import massageHotstone from "@/assets/massage-hotstone.jpg";
 import massageAroma from "@/assets/massage-aroma.jpg";
 import massageDeep from "@/assets/massage-deep.jpg";
 
 const services = [
   {
     title: "Swedish Massage",
     description: "A gentle, full-body massage designed to relax muscles and improve circulation.",
     duration: "60 min",
    price: "20,000 RWF",
     image: massageSwedish,
   },
   {
     title: "Hot Stone Therapy",
     description: "Heated volcanic stones melt away tension and restore balance to body and mind.",
     duration: "90 min",
    price: "30,000 RWF",
     image: massageHotstone,
   },
   {
     title: "Aromatherapy",
     description: "Essential oils combined with massage techniques for deep relaxation and healing.",
     duration: "75 min",
    price: "25,000 RWF",
     image: massageAroma,
   },
   {
     title: "Deep Tissue",
     description: "Targeted pressure to release chronic muscle tension and restore flexibility.",
     duration: "60 min",
    price: "28,000 RWF",
     image: massageDeep,
   },
 ];
 
 const Services = () => {
   return (
     <section id="services" className="py-24 lg:py-32 bg-gradient-to-b from-background to-card">
       <div className="container mx-auto px-6">
         {/* Section Header */}
         <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-24">
           <p className="text-primary tracking-[0.2em] uppercase text-sm mb-4">
             Our Services
           </p>
           <h2 className="font-serif text-3xl md:text-5xl font-medium mb-6">
             Signature <span className="text-gradient-gold">Treatments</span>
           </h2>
           <p className="text-muted-foreground leading-relaxed">
             Each treatment is crafted to provide a transformative experience, 
             blending traditional techniques with modern wellness practices.
           </p>
         </div>
 
         {/* Services Grid */}
         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
           {services.map((service, index) => (
             <div
               key={service.title}
               className="group relative overflow-hidden rounded-lg glass-card transition-all duration-500 hover:border-primary/30"
               style={{ animationDelay: `${index * 100}ms` }}
             >
               {/* Image */}
               <div className="aspect-[4/5] overflow-hidden">
                 <img
                   src={service.image}
                   alt={service.title}
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
               </div>
 
               {/* Content */}
               <div className="absolute bottom-0 left-0 right-0 p-6">
                 <div className="flex items-center gap-2 text-primary text-sm mb-2">
                   <span>{service.duration}</span>
                   <span className="w-1 h-1 bg-primary rounded-full" />
                   <span>{service.price}</span>
                 </div>
                 <h3 className="font-serif text-xl font-medium mb-2">
                   {service.title}
                 </h3>
                 <p className="text-muted-foreground text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                   {service.description}
                 </p>
               </div>
             </div>
           ))}
         </div>
       </div>
     </section>
   );
 };
 
 export default Services;