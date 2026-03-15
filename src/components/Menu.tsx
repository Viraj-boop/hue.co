import { motion } from 'motion/react';

const MENU_ITEMS = [
  {
    id: 1,
    name: "Crimson Velvet Latte",
    desc: "Signature espresso, steamed milk, beetroot essence, vanilla bean.",
    price: "₹350",
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
  },
  {
    id: 2,
    name: "Azure Matcha",
    desc: "Ceremonial grade matcha, butterfly pea flower, oat milk.",
    price: "₹400",
    img: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
  },
  {
    id: 3,
    name: "Golden Hour Croissant",
    desc: "Flaky butter pastry, saffron glaze, pistachio dust.",
    price: "₹280",
    img: "https://images.unsplash.com/photo-1555507036-ab1f40ce88f4?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
  },
  {
    id: 4,
    name: "Charcoal Mocha",
    desc: "Dark chocolate, activated charcoal, double espresso shot.",
    price: "₹380",
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-32 px-6 md:px-12 bg-[var(--color-hue-ink)] text-[var(--color-hue-bg)]">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-b border-[var(--color-hue-bg)]/10 pb-12"
        >
          <div>
            <h2 className="text-5xl md:text-7xl font-serif font-medium tracking-tight leading-none mb-6">
              Curated <br /> Creations.
            </h2>
            <div className="w-16 h-[1px] bg-[var(--color-hue-accent)]" />
          </div>
          <p className="text-[var(--color-hue-bg)]/60 max-w-sm text-base font-sans font-light">
            Every item on our menu is a work of art, crafted with precision and passion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {MENU_ITEMS.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              className="group relative flex flex-col sm:flex-row h-full gap-6 items-center"
            >
              <div className="w-full sm:w-2/5 aspect-square sm:aspect-[4/5] overflow-hidden rounded-sm">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-center w-full sm:w-3/5 py-4">
                <div className="flex justify-between items-start mb-4 border-b border-[var(--color-hue-bg)]/10 pb-4">
                  <h3 className="text-xl font-serif font-medium tracking-wide">{item.name}</h3>
                  <span className="text-[var(--color-hue-accent)] font-medium text-lg ml-4">{item.price}</span>
                </div>
                <p className="text-[var(--color-hue-bg)]/60 font-sans font-light text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-24 text-center"
        >
          <a href="#" className="inline-block border-b border-[var(--color-hue-bg)]/30 pb-1 uppercase tracking-[0.2em] text-xs font-sans font-medium hover:text-[var(--color-hue-accent)] hover:border-[var(--color-hue-accent)] transition-colors duration-300">
            View Full Menu
          </a>
        </motion.div>
      </div>
    </section>
  );
}
