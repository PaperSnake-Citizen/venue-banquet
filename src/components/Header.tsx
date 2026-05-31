import { useState, useEffect } from "react";

const NAV_LINKS = ["Home", "Gallery", "Packages", "Contact"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0d0b08]/95 border-b border-[#c9a84c]/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div>
          <p className="text-[9px] tracking-[0.4em] text-[#c9a84c] uppercase font-['Montserrat']">
            The
          </p>
          <h1 className="text-xl font-light tracking-widest text-white uppercase font-['Montserrat']">
            Venue <span className="text-[#c9a84c]">Banquet</span>
          </h1>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link.toLowerCase())}
                className="text-[10px] tracking-[0.2em] uppercase font-['Montserrat'] text-white/50 hover:text-[#c9a84c] transition-colors duration-300"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="https://wa.me/923313331398"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block border border-[#c9a84c] text-[#c9a84c] text-[10px] tracking-[0.2em] uppercase font-['Montserrat'] px-5 py-2.5 hover:bg-[#c9a84c] hover:text-black transition-all duration-300"
        >
          Book Now
        </a>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            {menuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0d0b08] border-t border-[#c9a84c]/20 px-6 py-4 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="text-[10px] tracking-[0.2em] uppercase font-['Montserrat'] text-white/60 hover:text-[#c9a84c] text-left transition-colors"
            >
              {link}
            </button>
          ))}
          <a
            href="https://wa.me/923313331398"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#c9a84c] text-[#c9a84c] text-[10px] tracking-[0.2em] uppercase font-['Montserrat'] px-5 py-3 text-center"
          >
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
}