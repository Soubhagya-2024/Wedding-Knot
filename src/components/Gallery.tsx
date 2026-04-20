import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { frontendConfig } from "../frontendConfig";

export default function Gallery() {
  const { gallery } = frontendConfig;
  const [filter, setFilter] = useState("All");

  const filteredItems = filter === "All" ? gallery.items : gallery.items.filter(i => i.category === filter);

  return (
    <section id="gallery" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-rose uppercase tracking-[0.4em] text-[10px] font-black mb-4 block">{gallery.subtitle}</span>
          <h2 className="text-5xl md:text-7xl font-serif mb-6 text-brand-primary">{gallery.title}</h2>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            {gallery.categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full text-[10px] uppercase font-black tracking-widest transition-all ${
                  filter === cat 
                  ? "bg-brand-primary text-white shadow-xl shadow-brand-primary/30" 
                  : "bg-brand-bg text-brand-primary hover:bg-brand-accent hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-xl"
              >
                <img 
                  src={item.url} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <span className="text-brand-accent text-[9px] uppercase font-black tracking-widest mb-1">{item.category}</span>
                  <h3 className="text-white text-xl font-serif">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
