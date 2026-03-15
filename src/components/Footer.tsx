import { motion } from 'motion/react';
import { Instagram, MapPin, Clock, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="visit" className="bg-[var(--color-hue-ink)] text-[var(--color-hue-bg)] py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <h1 className="text-[20vw] font-serif font-medium tracking-tight leading-none whitespace-nowrap absolute -bottom-20 left-0 text-[var(--color-hue-bg)]">
          HUE.CO
        </h1>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="col-span-1 md:col-span-2 lg:col-span-1 flex flex-col gap-6"
        >
          <h2 className="text-4xl font-serif font-medium tracking-[0.15em] uppercase">HUE.CO</h2>
          <p className="text-[var(--color-hue-bg)]/60 font-sans font-light leading-relaxed max-w-sm text-sm">
            Where color meets coffee. A curated space for art, aesthetics, and artisanal brews in India.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="https://www.instagram.com/hue.co.india" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-[var(--color-hue-bg)]/20 flex items-center justify-center hover:bg-[var(--color-hue-bg)] hover:text-[var(--color-hue-ink)] transition-colors duration-300">
              <Instagram size={16} strokeWidth={1.5} />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <h3 className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-[var(--color-hue-accent)]">Visit Us</h3>
          <ul className="flex flex-col gap-4 text-[var(--color-hue-bg)]/60 font-sans font-light text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} strokeWidth={1.5} className="mt-1 flex-shrink-0 text-[var(--color-hue-accent)]" />
              <span>123 Aesthetic Avenue,<br />Creative District,<br />Surat, India</span>
            </li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <h3 className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-[var(--color-hue-accent)]">Hours</h3>
          <ul className="flex flex-col gap-4 text-[var(--color-hue-bg)]/60 font-sans font-light text-sm">
            <li className="flex items-start gap-3">
              <Clock size={16} strokeWidth={1.5} className="mt-1 flex-shrink-0 text-[var(--color-hue-accent)]" />
              <div>
                <p className="font-medium text-[var(--color-hue-bg)]">Mon - Fri</p>
                <p>8:00 AM - 10:00 PM</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={16} strokeWidth={1.5} className="mt-1 flex-shrink-0 text-[var(--color-hue-accent)]" />
              <div>
                <p className="font-medium text-[var(--color-hue-bg)]">Sat - Sun</p>
                <p>9:00 AM - 11:00 PM</p>
              </div>
            </li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <h3 className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-[var(--color-hue-accent)]">Contact</h3>
          <ul className="flex flex-col gap-4 text-[var(--color-hue-bg)]/60 font-sans font-light text-sm">
            <li className="flex items-center gap-3">
              <Mail size={16} strokeWidth={1.5} className="flex-shrink-0 text-[var(--color-hue-accent)]" />
              <a href="mailto:hello@hue.co.india" className="hover:text-[var(--color-hue-bg)] transition-colors">hello@hue.co.india</a>
            </li>
            <li className="mt-6">
              <a href="#" className="inline-block border-b border-[var(--color-hue-bg)]/30 pb-1 uppercase tracking-[0.2em] text-xs font-medium hover:text-[var(--color-hue-bg)] hover:border-[var(--color-hue-bg)] transition-colors">
                Book a Table
              </a>
            </li>
          </ul>
        </motion.div>

      </div>

      <div className="max-w-7xl mx-auto relative z-10 mt-32 pt-8 border-t border-[var(--color-hue-bg)]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[var(--color-hue-bg)]/40 font-sans font-light tracking-wide">
        <p>&copy; {new Date().getFullYear()} Hue.co.india. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-[var(--color-hue-bg)] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[var(--color-hue-bg)] transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
