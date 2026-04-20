import { motion } from "motion/react";

const portfolio = [
  {
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000",
    title: "Classic Ballroom",
    location: "Grand Palace"
  },
  {
    url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=1000",
    title: "Rustic Barn",
    location: "Meadow View"
  },
  {
    url: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1000",
    title: "Seaside Sunset",
    location: "Azure Bay"
  },
  {
    url: "https://images.unsplash.com/photo-1549417229-aa67d3239c08?auto=format&fit=crop&q=80&w=1000",
    title: "Garden Intimacy",
    location: "Secret Estate"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-brand-accent uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Our Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-serif">Recent Love Stories</h2>
          </div>
          <button className="text-[10px] uppercase tracking-widest font-bold border-b border-brand-primary pb-2 hover:text-brand-accent hover:border-brand-accent transition-all">
            View All Projects
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {portfolio.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden aspect-[4/5]"
            >
              <img 
                src={item.url} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <span className="text-white/70 uppercase tracking-widest text-[9px] mb-2">{item.location}</span>
                <h3 className="text-white text-3xl font-serif">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
