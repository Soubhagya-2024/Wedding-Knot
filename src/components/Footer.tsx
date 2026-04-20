import { Heart, Instagram, Facebook, Twitter, Mail, Phone } from "lucide-react";
import { frontendConfig } from "../frontendConfig";

export default function Footer() {
  const { brand, contact, footer } = frontendConfig;

  return (
    <footer className="bg-brand-primary text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Heart className="h-6 w-6" style={{ color: brand.logoColor, fill: brand.logoColor }} />
              <span className="text-2xl font-serif tracking-tight font-medium">{brand.name}</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              {brand.slogan}. We believe every wedding is a unique masterpiece waiting to be unveiled.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white/60 hover:text-brand-accent transition-colors">
                 <Phone className="h-4 w-4" />
                 <span className="text-xs">{contact.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 hover:text-brand-accent transition-colors">
                 <Mail className="h-4 w-4" />
                 <span className="text-xs">{contact.email}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#about" className="hover:text-brand-accent transition-all">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-accent transition-all">Services</a></li>
              <li><a href="#gallery" className="hover:text-brand-accent transition-all">Gallery</a></li>
              <li><a href="#contact" className="hover:text-brand-accent transition-all">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">{footer.newsletterTitle}</h4>
            <p className="text-sm text-white/60 mb-4 italic">{footer.newsletterSubtitle}</p>
            <div className="flex bg-white/10 p-1 rounded-lg">
              <input type="email" placeholder="Email Address" className="bg-transparent border-0 px-4 py-2 text-sm w-full outline-hidden" />
              <button className="px-4 py-2 bg-brand-accent text-brand-primary text-[10px] uppercase font-bold tracking-widest rounded-md">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/40">
          <p>{footer.copyright}</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-all">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
