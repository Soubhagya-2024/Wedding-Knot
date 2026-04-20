import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";
import { frontendConfig } from "../frontendConfig";

export default function Contact() {
  const { contact } = frontendConfig;

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-brand-rose uppercase tracking-[0.2em] text-xs font-bold mb-4 block">{contact.subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8">{contact.title}</h2>
            <p className="text-gray-500 mb-12 leading-relaxed max-w-md">
              We'd love to hear about your vision. Fill out the form or reach out directly to start crafting your perfect day.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-center group">
                <div className="w-14 h-14 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all duration-500">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-black mb-1">Call Us</h4>
                  <p className="text-sm font-medium text-brand-primary">{contact.phone}</p>
                </div>
              </div>
              <div className="flex gap-6 items-center group">
                <div className="w-14 h-14 rounded-2xl bg-brand-rose/10 flex items-center justify-center text-brand-rose group-hover:bg-brand-rose group-hover:text-white transition-all duration-500">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-black mb-1">Email</h4>
                  <p className="text-sm font-medium text-brand-primary">{contact.email}</p>
                </div>
              </div>
              <div className="flex gap-6 items-center group">
                <div className="w-14 h-14 rounded-2xl bg-brand-teal/10 flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-all duration-500">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-black mb-1">Studio</h4>
                  <p className="text-sm font-medium text-brand-primary">{contact.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-brand-primary p-10 md:p-16 rounded-[40px] shadow-2xl shadow-brand-primary/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-rose/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-accent/20 rounded-full blur-3xl" />
            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[9px] uppercase tracking-widest font-black mb-3 block text-white/50">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border-0 py-4 px-6 focus:ring-1 focus:ring-brand-accent outline-hidden rounded-xl text-white" placeholder="John Doe" />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-widest font-black mb-3 block text-white/50">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border-0 py-4 px-6 focus:ring-1 focus:ring-brand-accent outline-hidden rounded-xl text-white" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="text-[9px] uppercase tracking-widest font-black mb-3 block text-white/50">Event Type</label>
                <select className="w-full bg-white/5 border-0 py-4 px-6 focus:ring-1 focus:ring-brand-accent outline-hidden rounded-xl text-white/60">
                   <option>Select Wedding Event</option>
                   <option>Haldi & Mehendi</option>
                   <option>Sangeet Night</option>
                   <option>Wedding Ceremony</option>
                   <option>Full Wedding Experience</option>
                </select>
              </div>
              <div>
                <label className="text-[9px] uppercase tracking-widest font-black mb-3 block text-white/50">{contact.form.title}</label>
                <textarea rows={4} className="w-full bg-white/5 border-0 py-4 px-6 focus:ring-1 focus:ring-brand-accent outline-hidden rounded-xl text-white" placeholder="Share your dreams with us..." />
              </div>
              <button className="w-full py-5 bg-brand-accent text-brand-primary uppercase tracking-[0.3em] text-[10px] font-black hover:bg-brand-rose hover:text-white transition-all duration-500 rounded-full shadow-lg shadow-brand-accent/20">
                {contact.form.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
