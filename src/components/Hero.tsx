import heroImage from "@/assets/hero-spa.jpg";
import massageImage from "@/assets/massage.jpeg";
import jacuzziImage from "@/assets/jacuzzi.jpeg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden paper-grain pt-24">
      {/* floating opal blobs */}
      <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-opal opacity-20 blur-[120px] animate-float" />
      <div className="absolute bottom-0 right-0 w-[22rem] h-[22rem] rounded-full bg-blush/20 blur-[100px] animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 container mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Copy */}
        <div className="lg:col-span-7 space-y-8">
          <div className="animate-fade-up flex items-center gap-3" style={{ animationDelay: "0.1s" }}>
            <span className="h-px w-12 bg-foreground/30" />
            <p className="text-xs tracking-[0.35em] uppercase text-foreground/60 font-semibold">
              Opal Spa · Wellness Studio
            </p>
          </div>

          <h1
            className="animate-fade-up font-serif text-5xl md:text-7xl xl:text-[5.5rem] leading-[1.02] font-light tracking-tight"
            style={{ animationDelay: "0.25s" }}
          >
            A little time
            <br />
            that's{" "}
            <span className="text-opal italic font-normal">entirely yours.</span>
          </h1>

          <p
            className="animate-fade-up text-lg text-muted-foreground max-w-xl leading-relaxed"
            style={{ animationDelay: "0.4s" }}
          >
            Come in stressed. Leave feeling refreshed. Massage, facials, steam,
            jacuzzi and more — self-care that never asks permission.
          </p>

          <div
            className="animate-fade-up flex flex-wrap items-center gap-4"
            style={{ animationDelay: "0.55s" }}
          >
            <a href="#services" className="btn-ink">
              Explore Treatments
            </a>
            <a href="#contact" className="btn-ghost">
              Book Your Visit
            </a>
          </div>

          {/* mini stats */}
          <div
            className="animate-fade-up flex gap-10 pt-6 border-t border-border/60 max-w-lg"
            style={{ animationDelay: "0.7s" }}
          >
            {[
              ["6", "Signature treatments"],
              ["2", "Warm therapists on call"],
              ["0", "Guilt. Just self-care"],
            ].map(([n, label]) => (
              <div key={label}>
                <p className="font-serif text-3xl">{n}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Collage */}
        <div className="lg:col-span-5 relative h-[34rem] hidden sm:block">
          <div className="absolute top-4 left-0 w-64 aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[var(--shadow-lift)] rotate-[-5deg] animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <img src={massageImage} alt="Massage" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-32 right-0 w-60 aspect-[3/4] rounded-[2rem] overflow-hidden shadow-[var(--shadow-lift)] rotate-[4deg] animate-fade-up" style={{ animationDelay: "0.65s" }}>
            <img src={heroImage} alt="Spa" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 left-16 w-56 aspect-square rounded-[2rem] overflow-hidden shadow-[var(--shadow-lift)] rotate-[2deg] animate-fade-up" style={{ animationDelay: "0.8s" }}>
            <img src={jacuzziImage} alt="Jacuzzi" className="w-full h-full object-cover" />
          </div>

          {/* rotating badge */}
          <div className="absolute -top-4 right-20 w-36 h-36 md:w-40 md:h-40 animate-spin-slow">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <path id="circlePath" d="M 50,50 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" />
              </defs>
              <text className="fill-foreground" fontSize="7.2" style={{ letterSpacing: "0.18em" }}>
                <textPath href="#circlePath" startOffset="0">
                  · OPAL SPA · COME IN STRESSED · LEAVE REFRESHED
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-opal" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
