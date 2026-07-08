import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center bg-card/50 backdrop-blur-xl border border-border/50 p-12 md:p-20 rounded-[3rem] shadow-2xl"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Ready to upgrade your salon?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join the 2,500+ top-tier salons that have already made the switch to SalonOS. Migration takes less than 24 hours.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-primary-foreground px-10 py-5 rounded-full text-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-secondary/80 text-foreground px-10 py-5 rounded-full text-lg font-semibold hover:bg-secondary transition-colors">
              Talk to Sales
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
