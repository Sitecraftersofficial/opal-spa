import { Phone, Mail, Instagram, Music2, ArrowRight } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* opal band */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-opal" />
      <div className="absolute -top-24 left-1/3 w-96 h-96 rounded-full bg-opal opacity-15 blur-[100px]" />

      <div className="container mx-auto px-6 relative">
        <div className="reveal max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-foreground/30" />
            <p className="text-xs tracking-[0.3em] uppercase text-foreground/60 font-semibold">
              Ready to treat yourself?
            </p>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-light leading-tight">
            Book your appointment{" "}
            <span className="text-opal italic">today.</span>
          </h2>
        </div>

        {/* big phone cards */}
        <div className="reveal mt-14 grid md:grid-cols-2 gap-6">
          {[
            { num: "0787 731 534", href: "tel:+250787731534" },
            { num: "0782 224 254", href: "tel:+250782224254" },
          ].map((p) => (
            <a
              key={p.num}
              href={p.href}
              className="group relative rounded-[2rem] bg-card border border-border p-8 md:p-10 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] hover:-translate-y-1 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-opal opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500" />
              <Phone className="w-6 h-6 text-foreground/40 mb-8" />
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2">
                Call us on
              </p>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-tight flex items-center gap-4">
                {p.num}
                <ArrowRight className="w-6 h-6 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-blush" />
              </p>
            </a>
          ))}
        </div>

        {/* secondary channels */}
        <div className="reveal mt-6 grid lg:grid-cols-3 gap-6">
          <a
            href="https://www.instagram.com/opal_spaltd?evlk=cWZsd3FwZGR4d3Zj"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-[2rem] bg-ink text-white p-8 shadow-[var(--shadow-soft)] hover:-translate-y-1 transition-all duration-500"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-opal/20 flex items-center justify-center">
                <Instagram className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50 mb-1">
                  Follow along
                </p>
                <p className="font-serif text-2xl">@opal_spaltd</p>
              </div>
            </div>
            <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
          </a>

          <a
            href="https://vm.tiktok.com/ZS9mMkYQxBhBm-c9pLo/"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-[2rem] bg-ink text-white p-8 shadow-[var(--shadow-soft)] hover:-translate-y-1 transition-all duration-500"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-opal/20 flex items-center justify-center">
                <Music2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50 mb-1">
                  Watch us on
                </p>
                <p className="font-serif text-2xl">TikTok</p>
              </div>
            </div>
            <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
          </a>

          <a
            href="mailto:opalspaltd@gmail.com"
            className="group flex items-center justify-between rounded-[2rem] bg-card border border-border p-8 shadow-[var(--shadow-soft)] hover:-translate-y-1 transition-all duration-500"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-1">
                  Write to us
                </p>
                <p className="font-serif text-2xl">opalspaltd@gmail.com</p>
              </div>
            </div>
            <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 text-blush" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
