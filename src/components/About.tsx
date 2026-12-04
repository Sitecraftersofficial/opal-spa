import { HeartHandshake, Leaf, Sparkles } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import steamImg from "@/assets/steam.jpeg";

const values = [
  {
    icon: HeartHandshake,
    title: "Self-care, not self-indulgence",
    text: "At Opal Spa, relaxation isn't a luxury you should feel guilty about. It's self-care.",
  },
  {
    icon: Leaf,
    title: "Gentle by nature",
    text: "Warm, clean and caring — every treatment is designed to leave you softer than you arrived.",
  },
  {
    icon: Sparkles,
    title: "Details that shine",
    text: "From fingertips to toes, from first steam to final rinse — the details matter here.",
  },
];

const About = () => {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-ink text-white overflow-hidden paper-grain">
      <div className="absolute -bottom-40 -right-40 w-[30rem] h-[30rem] rounded-full bg-opal opacity-20 blur-[120px]" />

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* visual */}
          <div className="reveal relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-lift)] rotate-[-2deg]">
              <img src={steamImg} alt="Inside Opal Spa" className="w-full aspect-[4/3] object-cover" />
            </div>
            <div className="absolute -bottom-14 -right-4 md:-right-14 w-48 h-48 md:w-60 md:h-60 rounded-2xl overflow-hidden bg-white ring-4 ring-ink animate-float shadow-xl flex items-center justify-center">
              <img src={logo} alt="Opal Spa logo" className="w-full h-full object-contain" />
            </div>
            <div className="absolute -top-6 left-6 bg-card text-foreground rounded-2xl px-6 py-4 shadow-[var(--shadow-soft)] -rotate-2">
              <p className="font-serif text-2xl leading-none">Est. Kigali</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                with love 💚
              </p>
            </div>
          </div>

          {/* copy */}
          <div className="reveal space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-10 bg-white/30" />
                <p className="text-xs tracking-[0.3em] uppercase text-white/60 font-semibold">
                  Our Story
                </p>
              </div>
              <h2 className="font-serif text-4xl md:text-6xl font-light leading-tight">
                A little escape from the{" "}
                <span className="text-opal italic">noise of everyday life.</span>
              </h2>
              <p className="text-white/60 leading-relaxed mt-6 max-w-xl">
                Opal Spa was built on a simple belief: everyone deserves a moment
                that's entirely theirs. A warm room, quiet hands and time that
                belongs to no one else. Whether you walk in wound up after a long
                day or simply want to feel polished and cared for — we're here for
                you.
              </p>
            </div>

            <div className="grid gap-6">
              {values.map((v) => (
                <div key={v.title} className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-full bg-opal/20 flex items-center justify-center flex-shrink-0">
                    <v.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl mb-1">{v.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed max-w-md">{v.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
