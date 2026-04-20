import { motion } from "motion/react";
import { frontendConfig } from "../frontendConfig";

export default function Hero() {
  const { hero } = frontendConfig;

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 scale-105">
        <motion.img 
          initial={{ scale: 1 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          src={hero.images.main} 
          alt="Vibrant Indian Wedding"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/80 via-brand-primary/40 to-transparent" />
      </div>

      <div className="relative z-10 text-left px-4 md:px-20 max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-brand-accent" />
            <span className="text-brand-accent uppercase tracking-[0.5em] text-[10px] font-black block">
              {hero.subtitle}
            </span>
          </div>
          <h1 className="text-6xl md:text-9xl text-white font-serif mb-8 leading-[0.9] tracking-tighter">
            {hero.title.first} <span className="text-brand-accent">{hero.title.highlight}</span> <br />
            {hero.title.second} <br />
            <span className="italic font-light text-brand-rose">{hero.title.subHighlight}</span>
          </h1>
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            <a 
              href="#gallery" 
              className="px-10 py-5 bg-brand-rose text-white font-black hover:bg-brand-primary transition-all uppercase tracking-[0.2em] text-[10px] rounded-full shadow-2xl shadow-brand-rose/40 text-center"
            >
              {hero.cta.explore}
            </a>
            <a 
              href="#contact" 
              className="px-10 py-5 border-2 border-white/30 text-white font-black hover:bg-white hover:text-brand-primary transition-all uppercase tracking-[0.2em] text-[10px] rounded-full backdrop-blur-md text-center"
            >
              {hero.cta.plan}
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24 bg-white/30 hidden md:block" />
    </section>
  );
}
