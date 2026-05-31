const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d0b08]"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-linear-to-b from-[#1a1408] via-[#0d0b08] to-[#0d0b08]" />
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 40%, #c9a84c20 0%, transparent 70%)",
        }}
      />

      {/* Decorative crosshair lines */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-[#c9a84c]/10" />
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#c9a84c]/10" />

      {/* Content — pt-24 pushes content below fixed header on mobile */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto w-full pt-24 pb-24">

        {/* Tag — smaller tracking on mobile to prevent overflow */}
        <p className="text-[#c9a84c] text-[8px] tracking-[0.25em] sm:tracking-[0.6em] uppercase font-['Montserrat'] mb-6 animate-pulse">
          ✦ Hyderabad's Premier Wedding Venue ✦
        </p>

        {/* Title — smaller clamp floor on mobile */}
        <h2 className="text-[clamp(38px,9vw,88px)] font-light leading-none tracking-wide text-white">
          The Venue
        </h2>
        <h2 className="text-[clamp(38px,9vw,88px)] font-light leading-none tracking-wide text-[#c9a84c] italic mb-8">
          Banquet
        </h2>

        {/* Tagline — hide side lines on mobile to avoid cramping */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="hidden sm:block h-px w-14 bg-[#c9a84c]/40" />
          <p className="text-white/40 text-[8px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.35em] uppercase font-['Montserrat']">
            Where Dreams Become Memories
          </p>
          <div className="hidden sm:block h-px w-14 bg-[#c9a84c]/40" />
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/923313331398"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#c9a84c] text-black text-[10px] tracking-[0.3em] uppercase font-['Montserrat'] px-10 py-4 hover:bg-[#e0bc6a] transition-colors duration-300"
          >
            Book Your Date
          </a>
          <button
            onClick={() => scrollTo("gallery")}
            className="border border-white/25 text-white/60 text-[10px] tracking-[0.3em] uppercase font-['Montserrat'] px-10 py-4 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300"
          >
            View Gallery
          </button>
        </div>

        {/* Stats — moved inside content div and away from scroll indicator */}
        <div className="mt-12 grid grid-cols-3 gap-4 max-w-xs mx-auto">
          {[
            ["600+", "Guest Capacity"],
            ["4.9★", "Google Rating"],
            ["24/7", "Always Open"],
          ].map(([val, label]) => (
            <div key={label} className="text-center">
              <p className="text-xl sm:text-2xl font-light text-[#c9a84c]">{val}</p>
              <p
                className="text-white/35 font-['Montserrat'] mt-1"
                style={{ fontSize: "8px", letterSpacing: "0.1em" }}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator — hidden on mobile to avoid overlap */}
      <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2">
        <p
          className="text-white/25 font-['Montserrat']"
          style={{ fontSize: "9px", letterSpacing: "0.3em" }}
        >
          SCROLL
        </p>
        <div className="w-px h-8 bg-linear-to-b from-[#c9a84c]/50 to-transparent" />
      </div>
    </section>
  );
}