const PACKAGES = [
  {
    name: "Silver",
    price: "PKR XX,XXX",         // ← ask owner
    capacity: "Up to XXX guests", // ← ask owner
    features: [
      "Basic Hall Decoration",
      "Sound System",
      "Parking",
      "Dedicated Staff",
      // ← add/remove based on what owner says
    ],
    featured: false,
  },
  {
    name: "Gold",
    price: "PKR XX,XXX",
    capacity: "Up to XXX guests",
    features: [
      "Premium Decoration",
      "Floral Stage Setup",
      "Sound & Lighting",
      "Parking",
      "Catering Support",
      // ← add/remove based on what owner says
    ],
    featured: true,
  },
  {
    name: "Platinum",
    price: "PKR XX,XXX",
    capacity: "Up to XXX guests",
    features: [
      "Luxury Decoration",
      "Custom Floral Stage",
      "Pro Lighting",
      "Valet Parking",
      "Full Catering",
      "Bridal Room",
      // ← add/remove based on what owner says
    ],
    featured: false,
  },
];

export default function Packages() {
  return (
    <section id="packages" className="py-24 px-6 bg-[#100e0a] border-t border-[#c9a84c]/10">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-[#c9a84c] text-[9px] tracking-[0.5em] uppercase font-['Montserrat'] mb-3">
            Pricing
          </p>
          <h2 className="text-5xl font-light text-white">Our Packages</h2>
          <div className="h-px w-20 bg-[#c9a84c]/40 mx-auto mt-5" />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative border p-8 transition-all duration-300 hover:-translate-y-1 ${
                pkg.featured
                  ? "border-[#c9a84c]"
                  : "border-white/10 hover:border-[#c9a84c]/40"
              }`}
            >
              {/* Popular badge */}
              {pkg.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#c9a84c] text-black text-[9px] font-['Montserrat'] tracking-[0.3em] px-4 py-1 whitespace-nowrap">
                  POPULAR
                </div>
              )}

              {/* Tier */}
              <p className="text-[#c9a84c] text-[9px] tracking-[0.4em] uppercase font-['Montserrat'] mb-4">
                {pkg.name}
              </p>

              {/* Price */}
              <p className="text-3xl font-light text-white mb-1">{pkg.price}</p>
              <p className="text-white/35 text-xs font-['Montserrat'] mb-8">
                {pkg.capacity}
              </p>

              <div className="h-px bg-white/10 mb-8" />

              {/* Features */}
              <ul className="space-y-3 mb-10">
                {pkg.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-white/65 font-['Montserrat']"
                    style={{ fontSize: "12px" }}
                  >
                    <span className="text-[#c9a84c] text-[9px]">✦</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="https://wa.me/923313331398"
                target="_blank"
                rel="noopener noreferrer"
                className={`block text-center text-[10px] tracking-[0.25em] uppercase font-['Montserrat'] py-3 transition-all duration-300 ${
                  pkg.featured
                    ? "bg-[#c9a84c] text-black hover:bg-[#e0bc6a]"
                    : "border border-white/20 text-white/55 hover:border-[#c9a84c] hover:text-[#c9a84c]"
                }`}
              >
                Enquire Now
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}