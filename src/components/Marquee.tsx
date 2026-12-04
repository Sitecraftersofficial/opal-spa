const Marquee = () => {
  const words = [
    "Come in stressed",
    "Leave refreshed",
    "Massage",
    "Facial",
    "Steam",
    "Jacuzzi",
    "Manicure",
    "Body Scrub",
    "Self-care",
  ];
  const row = [...words, ...words];

  return (
    <div className="relative py-6 border-y border-border bg-card/60 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-6 px-6 font-serif text-2xl md:text-3xl font-light text-foreground/70">
            {w}
            <span className="w-2 h-2 rounded-full bg-opal flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
