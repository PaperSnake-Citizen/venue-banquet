export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#0d0b08] border-t border-[#c9a84c]/10">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-[#c9a84c] text-[9px] tracking-[0.5em] uppercase font-['Montserrat'] mb-3">
            Get In Touch
          </p>
          <h2 className="text-5xl font-light text-white">Book Your Date</h2>
          <div className="h-px w-20 bg-[#c9a84c]/40 mx-auto mt-5" />
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-16">

          {/* Left — Info */}
          <div className="space-y-8">
            {[
              {
                icon: "📍",
                label: "Location",
                val: "Main Jamshoro Rd, opposite Paratha Karak, Qasimabad, Hyderabad",
              },
              {
                icon: "📞",
                label: "Phone / WhatsApp",
                val: "+92 331 333 1398",
              },
              {
                icon: "🕐",
                label: "Hours",
                val: "Open 24 Hours",
              },
            ].map(({ icon, label, val }) => (
              <div key={label} className="flex gap-4 items-start">
                <span className="text-2xl">{icon}</span>
                <div>
                  <p className="text-[#c9a84c] text-[9px] tracking-[0.35em] uppercase font-['Montserrat'] mb-1">
                    {label}
                  </p>
                  <p className="text-white/60 text-sm font-['Montserrat']">{val}</p>
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/923313331398"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white text-[10px] tracking-[0.2em] uppercase font-['Montserrat'] px-8 py-4 hover:bg-[#20b858] transition-colors duration-300"
            >
              <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Right — Google Maps embed */}
          <div className="w-full min-h-75 border border-white/10">
            <iframe
              title="The Venue Banquet Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d57653.848645684404!2d68.2693356!3d25.4260399!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c7734024bf8a7%3A0x55fd87e622b73963!2sThe%20Venue%20Banquet!5e0!3m2!1sen!2s!4v1780229590400!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "300px", filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </div>
    </section>
  );
}