import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-[var(--color-hue-bg)] text-[var(--color-hue-ink)]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative aspect-[4/5] overflow-hidden rounded-sm"
        >
          <img 
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000&ixlib=rb-4.0.3" 
            alt="Barista crafting coffee" 
            className="object-cover w-full h-full"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[var(--color-hue-accent)]/10 mix-blend-overlay" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col gap-8"
        >
          <h2 className="text-5xl md:text-7xl font-serif font-medium tracking-tight leading-none">
            More Than <br /> Just A Cafe.
          </h2>
          <div className="w-16 h-[1px] bg-[var(--color-hue-accent)]" />
          <p className="text-base md:text-lg font-sans font-light leading-relaxed text-[var(--color-hue-ink)]/70">
            Hue.co.india was born from a simple idea: that coffee and art belong together. We've created a space where every detail, from the vibrant hues of our interior to the meticulous craft of our baristas, is designed to inspire.
          </p>
          <p className="text-base md:text-lg font-sans font-light leading-relaxed text-[var(--color-hue-ink)]/70">
            Whether you're here for a morning espresso, an afternoon matcha, or an evening gathering, you'll find a community that celebrates creativity and connection.
          </p>
          
          <div className="grid grid-cols-2 gap-8 mt-8 pt-8 border-t border-[var(--color-hue-ink)]/10">
            <div>
              <h4 className="text-4xl font-serif font-medium text-[var(--color-hue-accent)]">100%</h4>
              <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[var(--color-hue-ink)]/60 mt-3">Artisanal Beans</p>
            </div>
            <div>
              <h4 className="text-4xl font-serif font-medium text-[var(--color-hue-olive)]">Vibe</h4>
              <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[var(--color-hue-ink)]/60 mt-3">Curated Daily</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
