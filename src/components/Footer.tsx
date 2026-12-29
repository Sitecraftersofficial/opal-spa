import { Instagram, Mail, Music2, Phone, ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-ink text-white pt-20 pb-8 overflow-hidden paper-grain">
      <div className="absolute -top-32 left-1/4 w-[28rem] h-[28rem] rounded-full bg-opal opacity-15 blur-[120px]" />

      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12 pb-16 border-b border-white/10">
          <div>
            <h2 className="font-serif text-4xl md:text-6xl font-light leading-none">
              Opal <span className="text-opal italic">Spa</span>
            </h2>
            <p className="text-white/50 mt-4 max-w-sm leading-relaxed">
              Relaxation isn't a luxury you should feel guilty about.
              It's self-care. 💚
            </p>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-14 h-14 rounded-full border border-white/25 flex items-center justify-center hover:bg-white hover:text-ink transition-all duration-300"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-10 py-12">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-4">Call</p>
            <a href="tel:+250787731534" className="block hover:text-white/70 transition-colors">0787 731 534</a>
            <a href="tel:+250782224254" className="block hover:text-white/70 transition-colors">0782 224 254</a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-4">Email</p>
            <a href="mailto:opalspaltd@gmail.com" className="hover:text-white/70 transition-colors">
              opalspaltd@gmail.com
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-4">Social</p>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/opal_spaltd?evlk=cWZsd3FwZGR4d3Zj"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-white/70 transition-colors"
              >
                <Instagram className="w-4 h-4" /> @opal_spaltd
              </a>
              <a
                href="https://vm.tiktok.com/ZS9mMkYQxBhBm-c9pLo/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-white/70 transition-colors"
              >
                <Music2 className="w-4 h-4" /> TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} Opal Spa. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <Phone className="w-3 h-3" /> Ready to treat yourself?
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
