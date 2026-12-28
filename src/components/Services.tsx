import { useRef, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import massageImg from "@/assets/massage.jpeg";
import facialImg from "@/assets/facial.jpeg";
import maniImg from "@/assets/manicureandpedicure.jpeg";
import steamImg from "@/assets/steam.jpeg";
import jacuzziImg from "@/assets/jacuzzi.jpeg";
import scrubImg from "@/assets/bodyscrubandexfoliation .jpeg";
import saunaImg from "@/assets/sauna-steam-bath.jpg";

const services = [
  {
    n: "01",
    title: "Massage",
    tagline: "Relief & Relaxation",
    hook: "Let the tension go. You deserve this moment. 💆🏽‍♀️",
    body: "Long day? Tired muscles? A mind that just won't slow down? Let our soothing massage help you unwind, ease everyday tension and enjoy a little time that's entirely yours. At Opal Spa, relaxation isn't a luxury you should feel guilty about. It's self-care.",
    close: "Come in stressed. Leave feeling refreshed. 💚",
    image: massageImg,
  },
  {
    n: "02",
    title: "Facial",
    tagline: "Skin Cleansing & Beauty",
    hook: "Your skin deserves more than just a quick wash. ✨",
    body: "Give your face the attention it deserves. Enjoy a refreshing facial experience designed to cleanse away daily buildup, refresh your complexion and leave your skin feeling soft, clean and cared for. Because healthy-looking, radiant skin starts with the right attention.",
    close: "Let your natural beauty shine with Opal Spa. 🌿",
    image: facialImg,
  },
  {
    n: "03",
    title: "Manicure & Pedicure",
    tagline: "Hand & Foot Care",
    hook: "Beautifully cared-for hands and feet never go unnoticed. 💅",
    body: "From perfectly groomed nails to a refreshing foot treatment, give yourself that polished, well-cared-for feeling from fingertips to toes. Whether you're preparing for a special occasion or simply treating yourself, we've got you covered.",
    close: "Walk out feeling polished. Look good down to the details. 💚",
    image: maniImg,
  },
  {
    n: "04",
    title: "Steam",
    tagline: "Skin Refreshment",
    hook: "Take a deep breath. Let your skin enjoy the warmth. 🌫️",
    body: "Sometimes your skin needs a little extra attention. Enjoy a warm steam session that helps soften the skin, loosen everyday buildup and prepare your face for a refreshing skincare routine. A beautiful way to slow down, breathe and give your skin some care.",
    close: "Refresh your skin. Reconnect with yourself. 🌿",
    image: steamImg,
  },
  {
    n: "05",
    title: "Jacuzzi",
    tagline: "Warm Bubbles & Total Relaxation",
    hook: "Imagine warm water, gentle bubbles and absolutely nowhere else to be. 🛁",
    body: "Sounds good, doesn't it? Step into our jacuzzi and let the warm, bubbling water create your perfect escape from the noise of everyday life. Sit back, relax and enjoy a moment where nothing else needs your attention.",
    close: "Your little escape is waiting at Opal Spa. 💚",
    image: jacuzziImg,
  },
  {
    n: "06",
    title: "Body Scrub & Exfoliation",
    tagline: "Skin Renewal",
    hook: "Out with the buildup. In with that fresh, smooth feeling. ✨",
    body: "Give your skin the fresh start it deserves. Our body scrub treatment helps remove dead skin cells, smooth rough areas and leave your skin feeling softer and refreshed. It's more than a beauty treatment. It's a chance to give your body the care it deserves.",
    close: "Feel the difference. Love the way your skin feels. 🌿",
    image: scrubImg,
  },
  {
    n: "07",
    title: "Waxing",
    tagline: "Smooth Skin & Confidence",
    hook: "Smooth skin, effortless confidence.",
    body: "A gentle waxing treatment for a smooth, polished finish.",
    close: "Feel confident in your skin.",
    image: scrubImg,
  },
  {
    n: "08",
    title: "Sauna & Steam Bath",
    tagline: "Warmth & Deep Relaxation",
    hook: "The Ultimate Sauna & Steam Bath Experience",
    body: "Escape the stress of everyday life and immerse yourself in a relaxing sauna and steam bath experience. Enjoy soothing warmth, unwind your body, refresh your mind, and experience deep relaxation in a peaceful, luxurious environment designed for your well-being.",
    close: "Unwind deeply. Leave renewed.",
    image: saunaImg,
  },
];

const Services = () => {
  const [active, setActive] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const s = services[active];

  const select = (i: number) => {
    setActive(i);
    // on small screens the detail card sits below the list — scroll it into view
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="container mx-auto px-6">
        {/* header */}
        <div className="reveal max-w-2xl mb-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-foreground/30" />
            <p className="text-xs tracking-[0.3em] uppercase text-foreground/60 font-semibold">
              The Menu
            </p>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-light leading-tight">
            Eight ways to feel like{" "}
            <span className="text-opal italic">yourself again.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* index list */}
          <div className="reveal lg:col-span-5">
            <ul className="border-t border-border">
              {services.map((svc, i) => (
                <li key={svc.n} className="border-b border-border">
                  <button
                    onClick={() => select(i)}
                    onMouseEnter={() => setActive(i)}
                    className={`w-full flex items-center gap-6 py-5 text-left transition-all duration-300 ${i === active ? "pl-4" : ""
                      }`}
                  >
                    <span className={`font-serif text-sm ${i === active ? "text-blush" : "text-muted-foreground"}`}>
                      {svc.n}
                    </span>
                    <span
                      className={`flex-1 font-serif text-2xl md:text-3xl font-light transition-all duration-300 ${i === active ? "text-foreground translate-x-1" : "text-foreground/40"
                        }`}
                    >
                      {svc.title}
                    </span>
                    <ArrowRight
                      className={`w-5 h-5 transition-all duration-300 ${i === active ? "text-foreground opacity-100 rotate-0" : "opacity-0 -rotate-45"
                        }`}
                    />
                  </button>
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn-ink mt-10">
              <Phone className="w-4 h-4" /> Book an Appointment
            </a>
          </div>

          {/* detail card */}
          <div ref={cardRef} className="reveal lg:col-span-7 scroll-mt-28">
            <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-lift)] h-full flex flex-col bg-card">
              <div className="relative h-64 sm:h-72 shrink-0">
                {/* all images stacked, crossfade on change — never blank */}
                {services.map((svc, i) => (
                  <img
                    key={svc.n}
                    src={svc.image}
                    alt={svc.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"
                      }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute bottom-4 left-8 right-8">
                  <p className="text-xs tracking-[0.3em] uppercase text-white/80 mb-2">
                    {s.tagline}
                  </p>
                  <h3 className="font-serif text-3xl md:text-5xl font-light text-white">{s.title}</h3>
                </div>
              </div>

              <div className="relative flex-1 bg-card text-foreground p-8 md:p-10">
                <p className="font-serif italic text-lg md:text-xl text-blush mb-4 max-w-xl">
                  {s.hook}
                </p>
                <p className="text-muted-foreground leading-relaxed max-w-xl text-sm md:text-base mb-6">
                  {s.body}
                </p>
                <p className="text-sm font-semibold bg-secondary rounded-full px-5 py-3 w-fit">
                  {s.close}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
