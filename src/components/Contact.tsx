 import { Button } from "@/components/ui/button";
 import { MapPin, Phone, Clock, Mail } from "lucide-react";
 
 const Contact = () => {
   const contactInfo = [
     {
       icon: MapPin,
       title: "Location",
       details: ["KG 123 St, Kigali", "Rwanda"],
     },
     {
       icon: Phone,
       title: "Phone",
       details: ["+250 788 123 456"],
     },
     {
       icon: Mail,
       title: "Email",
       details: ["hello@serenityspa.rw"],
     },
     {
       icon: Clock,
       title: "Hours",
       details: ["Mon - Sun: 9AM - 9PM"],
     },
   ];
 
   return (
     <section id="contact" className="py-24 lg:py-32 bg-gradient-to-b from-card to-background">
       <div className="container mx-auto px-6">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
           {/* Left Side */}
           <div className="space-y-8">
             <div>
               <p className="text-primary tracking-[0.2em] uppercase text-sm mb-4">
                 Get in Touch
               </p>
               <h2 className="font-serif text-3xl md:text-5xl font-medium mb-6">
                 Begin Your <span className="text-gradient-gold">Journey</span>
               </h2>
               <p className="text-muted-foreground leading-relaxed">
                 Ready to experience true relaxation? Book your appointment today 
                 and let us guide you on a path to complete rejuvenation.
               </p>
             </div>
 
             {/* Contact Info Grid */}
             <div className="grid sm:grid-cols-2 gap-6">
               {contactInfo.map((item) => (
                 <div
                   key={item.title}
                   className="flex items-start gap-4"
                 >
                   <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                     <item.icon className="w-5 h-5 text-primary" />
                   </div>
                   <div>
                     <h3 className="font-medium mb-1">{item.title}</h3>
                     {item.details.map((detail, index) => (
                       <p key={index} className="text-muted-foreground text-sm">
                         {detail}
                       </p>
                     ))}
                   </div>
                 </div>
               ))}
             </div>
           </div>
 
           {/* Right Side - Contact Form */}
           <div className="glass-card rounded-lg p-8 lg:p-10">
             <h3 className="font-serif text-2xl font-medium mb-6">
               Book an Appointment
             </h3>
             <form className="space-y-6">
               <div className="grid sm:grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm text-muted-foreground mb-2">
                     First Name
                   </label>
                   <input
                     type="text"
                     className="w-full px-4 py-3 bg-background/50 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                     placeholder="John"
                   />
                 </div>
                 <div>
                   <label className="block text-sm text-muted-foreground mb-2">
                     Last Name
                   </label>
                   <input
                     type="text"
                     className="w-full px-4 py-3 bg-background/50 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                     placeholder="Doe"
                   />
                 </div>
               </div>
               <div>
                 <label className="block text-sm text-muted-foreground mb-2">
                   Email
                 </label>
                 <input
                   type="email"
                   className="w-full px-4 py-3 bg-background/50 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                   placeholder="john@example.com"
                 />
               </div>
               <div>
                 <label className="block text-sm text-muted-foreground mb-2">
                   Phone
                 </label>
                 <input
                   type="tel"
                   className="w-full px-4 py-3 bg-background/50 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                   placeholder="+250 788 000 000"
                 />
               </div>
               <div>
                 <label className="block text-sm text-muted-foreground mb-2">
                   Service
                 </label>
                 <select className="w-full px-4 py-3 bg-background/50 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors">
                   <option value="">Select a service</option>
                   <option value="swedish">Swedish Massage</option>
                   <option value="hotstone">Hot Stone Therapy</option>
                   <option value="aromatherapy">Aromatherapy</option>
                   <option value="deep-tissue">Deep Tissue</option>
                 </select>
               </div>
               <div>
                 <label className="block text-sm text-muted-foreground mb-2">
                   Message (Optional)
                 </label>
                 <textarea
                   rows={4}
                   className="w-full px-4 py-3 bg-background/50 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                   placeholder="Any special requests..."
                 />
               </div>
               <Button variant="gold" size="lg" className="w-full">
                 Book Appointment
               </Button>
             </form>
           </div>
         </div>
       </div>
     </section>
   );
 };
 
 export default Contact;