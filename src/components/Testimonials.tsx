import { motion } from "motion/react";
import { frontendConfig } from "../frontendConfig";

export default function Testimonials() {
  const { testimonials } = frontendConfig;

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-rose uppercase tracking-[0.4em] text-[10px] font-black mb-4 block">{testimonials.subtitle}</span>
          <h2 className="text-5xl md:text-7xl font-serif text-brand-primary">{testimonials.title}</h2>
          <div className="mt-8 w-32 h-1 bg-brand-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.list.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-brand-bg p-8 rounded-3xl relative"
            >
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-brand-accent"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif text-lg text-brand-primary">{testimonial.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest text-brand-rose font-bold">{testimonial.event}</p>
                </div>
              </div>
              <p className="text-gray-500 italic leading-relaxed text-sm">
                 "{testimonial.text}"
              </p>
              <div className="absolute top-6 right-8 text-brand-accent/20">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V15M3.017 21L3.017 18C3.017 16.8954 3.91238 16 5.017 16H8.017C8.56928 16 9.017 15.5523 9.017 15V9C9.017 8.44772 8.56928 8 8.017 8H4.017C3.46472 8 3.017 8.44772 3.017 9V15" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
