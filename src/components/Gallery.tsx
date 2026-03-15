import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

const IMAGES = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1555507036-ab1f40ce88f4?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-32 px-6 md:px-12 bg-[var(--color-hue-bg)] text-[var(--color-hue-ink)]">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-serif font-medium tracking-tight leading-none mb-6">
            The <span className="italic text-[var(--color-hue-accent)]">Vibe</span>
          </h2>
          <p className="text-[var(--color-hue-ink)]/70 max-w-xl text-base font-sans font-light mb-10">
            Follow our journey and immerse yourself in the aesthetics of Hue.co.india.
          </p>
          <a 
            href="https://www.instagram.com/hue.co.india" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 rounded-full border border-[var(--color-hue-ink)]/20 hover:border-[var(--color-hue-ink)] hover:bg-[var(--color-hue-ink)] hover:text-[var(--color-hue-bg)] transition-all duration-500 font-sans font-medium uppercase tracking-[0.2em] text-xs"
          >
            <Instagram size={16} strokeWidth={1.5} /> @hue.co.india
          </a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {IMAGES.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              className={`relative overflow-hidden rounded-sm group ${index === 0 || index === 3 ? 'aspect-square' : 'aspect-[4/5]'}`}
            >
              <img 
                src={img} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[var(--color-hue-ink)]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <Instagram className="text-[var(--color-hue-bg)] w-8 h-8" strokeWidth={1} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
