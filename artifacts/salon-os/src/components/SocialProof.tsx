import { motion } from 'framer-motion';

const brands = [
  { name: "AURA", font: "font-display italic tracking-widest" },
  { name: "BLANC", font: "font-sans font-bold tracking-tight" },
  { name: "KINETIC", font: "font-mono font-bold tracking-tighter" },
  { name: "VÉLURE", font: "font-display font-medium tracking-widest" },
  { name: "OASIS", font: "font-sans font-black tracking-normal" },
  { name: "LUMEN", font: "font-display font-light tracking-wide" },
];

export function SocialProof() {
  return (
    <section id="social-proof" className="py-20 border-y border-border/30 bg-secondary/10">
      <div className="container mx-auto px-6 text-center">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-12">
          Powering over 2,500+ premium salons and spas globally
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
          {brands.map((brand, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className={`text-2xl md:text-3xl text-foreground ${brand.font}`}
            >
              {brand.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
