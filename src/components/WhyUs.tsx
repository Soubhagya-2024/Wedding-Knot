export default function WhyUs() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* ================= LEFT POSTER ================= */}
        <div className="relative bg-brand-primary text-white rounded-3xl p-10 shadow-2xl overflow-hidden">

          {/* decorative glow */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-rose/30 rounded-full blur-3xl" />

          <h3 className="text-3xl font-serif mb-8">
            Why We Are Chosen
          </h3>

          <ul className="space-y-5 text-sm uppercase tracking-widest font-semibold">

            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-brand-rose rounded-full" />
              Experienced Planners
            </li>

            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-brand-rose rounded-full" />
              Affordable Pricing
            </li>

            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-brand-rose rounded-full" />
              Creative Designs
            </li>

            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-brand-rose rounded-full" />
              End-to-End Execution
            </li>

          </ul>

          {/* bottom highlight */}
          <div className="mt-10 text-xs tracking-[0.3em] uppercase opacity-70">
            Making every moment special
          </div>

        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div className="space-y-6">

          <h2 className="text-5xl md:text-6xl font-serif text-brand-primary">
            Why Wedding Knot?
          </h2>

          <p className="text-gray-600 leading-relaxed">
            At Wedding Knot, we believe every celebration should be unique,
            emotional, and unforgettable. We don’t just plan events—we create
            memories that last forever.
          </p>

          <p className="text-gray-600 leading-relaxed">
            From intimate ceremonies to grand destination weddings, our team
            ensures every detail is handled with creativity, precision, and care.
          </p>

          <div className="pt-4">
            <button className="bg-brand-rose text-white px-6 py-3 rounded-full text-xs uppercase tracking-widest hover:bg-rose-600 transition">
              Know More
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}