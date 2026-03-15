import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[var(--color-hue-ink)] text-[var(--color-hue-bg)] flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2047&ixlib=rb-4.0.3"
          alt="Aesthetic cafe interior"
          className="w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-hue-ink)]/30 via-transparent to-[var(--color-hue-ink)]/90" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium tracking-tight leading-[0.9] mb-6">
            Where Color <br />
            <span className="italic text-[var(--color-hue-accent)]">Meets Coffee</span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm md:text-base font-sans tracking-widest uppercase max-w-2xl mx-auto text-[var(--color-hue-sand)] mb-12"
        >
          An immersive cafe experience in India.
        </motion.p>

        <motion.a 
          href="#menu"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="group relative inline-flex items-center justify-center px-10 py-4 font-sans font-medium uppercase tracking-[0.2em] text-xs overflow-hidden rounded-full border border-[var(--color-hue-bg)]/30 hover:border-[var(--color-hue-bg)] text-[var(--color-hue-bg)] transition-all duration-500"
        >
          <span className="absolute inset-0 w-full h-full bg-[var(--color-hue-bg)] transform scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-out" />
          <span className="relative z-10 group-hover:text-[var(--color-hue-ink)] transition-colors duration-500">Explore Menu</span>
        </motion.a>
      </div>
    </section>
  );
}
