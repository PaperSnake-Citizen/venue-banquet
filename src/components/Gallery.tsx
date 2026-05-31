const IMAGES = [
  { id: 1, alt: "Grand Hall Interior", featured: true },
  { id: 2, alt: "Stage Setup" },
  { id: 3, alt: "Floral Decoration" },
  { id: 4, alt: "Dining Arrangement" },
  { id: 5, alt: "Seating Layout" },
];

const IMAGE_SRCS: Record<number, string> = {
  1: "/images/p6.webp",
  2: "/images/p2.webp",
  3: "/images/p5.webp",
  4: "/images/p4.webp",
  5: "/images/p1.webp",
};

const GRADIENTS: Record<number, string> = {
  1: "from-amber-950 to-yellow-800",
  2: "from-yellow-950 to-amber-700",
  3: "from-purple-950 to-pink-800",
  4: "from-stone-900 to-amber-800",
  5: "from-sky-950 to-blue-800",
};

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 bg-[#0d0b08]">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-[#c9a84c] text-[9px] tracking-[0.5em] uppercase font-['Montserrat'] mb-3">
            Our Space
          </p>
          <h2 className="text-5xl font-light text-white">Gallery</h2>
          <div className="h-px w-20 bg-[#c9a84c]/40 mx-auto mt-5" />
        </div>

        {/* Mobile grid — simple 1 col stacked */}
        <div className="flex flex-col gap-2 md:hidden">
          {IMAGES.map((img) => (
            <GalleryItem
              key={img.id}
              img={img}
              className="w-full h-56"
            />
          ))}
        </div>

        {/* Desktop grid — featured spanning layout */}
        <div className="hidden md:grid md:grid-cols-3 md:grid-rows-2 gap-2">
          {IMAGES.map((img) => (
            <GalleryItem
              key={img.id}
              img={img}
              className={
                img.featured
                  ? "col-span-2 row-span-2 min-h-[420px]"
                  : "min-h-[200px]"
              }
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function GalleryItem({
  img,
  className,
}: {
  img: { id: number; alt: string; featured?: boolean };
  className: string;
}) {
  return (
    <div className={`relative overflow-hidden group cursor-pointer ${className}`}>
      <img
        src={IMAGE_SRCS[img.id]}
        alt={img.alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
          (e.target as HTMLImageElement).nextElementSibling?.removeAttribute("hidden");
        }}
      />
      {/* Fallback gradient */}
      <div
        hidden
        className={`absolute inset-0 bg-gradient-to-br ${GRADIENTS[img.id]} flex items-center justify-center`}
      >
        <p className="text-white/30 text-xs font-['Montserrat'] tracking-widest uppercase">
          {img.alt}
        </p>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/50 p-3">
          <svg width="18" height="18" fill="none" stroke="white" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </div>
      </div>
    </div>
  );
}