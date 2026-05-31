export default function Footer() {
  return (
    <footer className="bg-[#0d0b08] border-t border-[#c9a84c]/10 py-14 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">

          {/* Logo */}
          <div>
            <p className="text-[9px] tracking-[0.4em] text-[#c9a84c] uppercase font-['Montserrat'] mb-1">
              The
            </p>
            <h2 className="text-2xl font-light tracking-widest text-white uppercase font-['Montserrat']">
              Venue <span className="text-[#c9a84c]">Banquet</span>
            </h2>
          </div>

          {/* Nav links */}
          <ul className="flex gap-8">
            {["Home", "Gallery", "Packages", "Contact"].map((link) => (
              <li key={link}>
                <button
                  onClick={() =>
                    document
                      .getElementById(link.toLowerCase())
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-[10px] tracking-[0.2em] uppercase font-['Montserrat'] text-white/40 hover:text-[#c9a84c] transition-colors duration-300"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>

        </div>

        {/* Divider */}
        <div className="h-px bg-[#c9a84c]/10 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-[10px] font-['Montserrat'] tracking-widest">
            © {new Date().getFullYear()} The Venue Banquet, Hyderabad. All rights reserved.
          </p>
          <p className="text-white/15 text-[10px] font-['Montserrat'] tracking-widest">
            Main Jamshoro Rd, Qasimabad, Hyderabad
          </p>
        </div>

      </div>
    </footer>
  );
}