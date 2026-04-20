import { motion } from "motion/react";
import { Menu, X, Heart } from "lucide-react";
import { useState } from "react";
import { frontendConfig } from "../frontendConfig";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { brand } = frontendConfig;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex flex-col items-center md:items-start group cursor-pointer">
            <div className="flex items-end">
  
  {/* Logo */}
  <div className="relative">
    <img
      src="src/Image/remove.space.png"
      alt="Logo"
      className="w-auto object-contain"
      // for check how many area image take
      //   className="block w-auto object-contain bg-red-200"

      style={{ height: "80px" }}
      // specify height of logo
    />
  </div>

  {/* Text (Name + Slogan stacked) */}
  <div className="flex flex-col ml-1">  
    {/* ml is distance betwn logo and text */}
    <span className="text-2xl md:text-3xl font-serif font-bold text-brand-primary">
      {brand.name}
    </span>

    <span className="text-[10px] uppercase tracking-[0.3em] font-black text-brand-accent">
      {brand.slogan}
    </span>
  </div>

</div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-10 uppercase tracking-widest text-[11px] font-black">
            <a href="#about" className="relative transition-colors hover:text-brand-rose group py-2">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-rose transition-all group-hover:w-full" />
            </a>
            <a href="#services" className="relative transition-colors hover:text-brand-teal group py-2">
              Services
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-teal transition-all group-hover:w-full" />
            </a>
            <a href="#gallery" className="relative transition-colors hover:text-brand-accent group py-2">
              Gallery
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full" />
            </a>
            <a href="#contact" className="px-6 py-2 bg-brand-primary text-white hover:bg-brand-rose transition-all rounded-full shadow-lg shadow-brand-primary/20">
              Contact Us
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-brand-accent/20 px-4 py-8 space-y-4"
        >
          <a href="#about" onClick={() => setIsOpen(false)} className="block text-lg font-serif">About</a>
          <a href="#services" onClick={() => setIsOpen(false)} className="block text-lg font-serif">Services</a>
          <a href="#portfolio" onClick={() => setIsOpen(false)} className="block text-lg font-serif">Portfolio</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block text-lg font-serif px-6 py-3 bg-brand-primary text-white inline-block">Contact Us</a>
        </motion.div>
      )}
    </nav>
  );
}
