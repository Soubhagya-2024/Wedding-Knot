import { motion } from "motion/react";
import { frontendConfig } from "../frontendConfig";

export default function About() {
  const { about } = frontendConfig;

  return (
    <section id="about" className="py-24 bg-brand-bg relative overflow-hidden">
      {/* Decorative floral watermark or background element */}
      <div className="absolute -top-24 -right-24 opacity-5 pointer-events-none">
        <svg width="600" height="600" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 0C100 0 110 50 150 50C190 50 200 100 150 100C100 100 100 150 100 150C100 150 90 100 50 100C10 100 0 50 50 50C90 50 100 0 100 0Z" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="aspect-square bg-gray-200 overflow-hidden"
            >
              <img 
                src={about.image} 
                alt="Portrait of our lead planner" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            {/* <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-accent p-8 hidden md:block">
              <span className="text-white text-6xl font-serif leading-none italic">{about.experienceYears}</span>
              <p className="text-white/80 text-xs uppercase tracking-widest mt-4 font-bold">Years of Creating Magical Memories</p>
            </div> */}
          </div>

          <div>
            <span className="text-brand-accent uppercase tracking-[0.2em] text-xs font-bold mb-4 block underline">{about.philosophy}</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">{about.title}</h2>
            <div className="space-y-6 text-gray-500 leading-relaxed text-sm">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <motion.div 
              className="mt-12 flex items-center gap-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="w-12 h-px bg-brand-primary" />
              <span className="font-serif italic text-xl">{about.founder}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
