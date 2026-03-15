import { motion } from 'motion/react';
import { Instagram, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 md:py-8 mix-blend-difference text-[var(--color-hue-bg)]"
    >
      <div className="text-2xl font-serif font-medium tracking-[0.15em] uppercase">
        HUE.CO
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-10 text-xs font-medium tracking-[0.2em] uppercase">
        <a href="#about" className="hover:opacity-60 transition-opacity">Story</a>
        <a href="#menu" className="hover:opacity-60 transition-opacity">Menu</a>
        <a href="#gallery" className="hover:opacity-60 transition-opacity">Vibe</a>
        <a href="#visit" className="hover:opacity-60 transition-opacity">Visit</a>
      </div>

      <div className="hidden md:flex items-center gap-4">
        <a href="https://www.instagram.com/hue.co.india" target="_blank" rel="noreferrer" className="hover:opacity-60 transition-opacity">
          <Instagram size={18} strokeWidth={1.5} />
        </a>
      </div>

      {/* Mobile Toggle */}
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-[var(--color-hue-ink)] text-[var(--color-hue-bg)] p-8 flex flex-col gap-8 text-sm font-sans uppercase tracking-[0.2em] md:hidden border-t border-white/10"
        >
          <a href="#about" onClick={() => setIsOpen(false)}>Story</a>
          <a href="#menu" onClick={() => setIsOpen(false)}>Menu</a>
          <a href="#gallery" onClick={() => setIsOpen(false)}>Vibe</a>
          <a href="#visit" onClick={() => setIsOpen(false)}>Visit</a>
          <a href="https://www.instagram.com/hue.co.india" target="_blank" rel="noreferrer" className="flex items-center gap-3 pt-4 border-t border-white/10">
            <Instagram size={18} strokeWidth={1.5} /> Instagram
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
