import { motion } from 'framer-motion';
import { Paintbrush, Globe, LayoutTemplate } from 'lucide-react';

export function WhiteLabel() {
  return (
    <section className="py-32 border-y border-border/30 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative"
          >
            <div className="absolute inset-0 bg-accent/20 blur-[100px] rounded-full" />
            
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="bg-background border border-border/50 p-6 rounded-2xl shadow-xl flex flex-col items-center text-center gap-4">
                  <div className="w-12 h-12 bg-rose-500 rounded-full" />
                  <div className="h-2 w-16 bg-muted rounded" />
                  <div className="h-8 w-full bg-rose-500/10 rounded-lg border border-rose-500/20" />
                </div>
                <div className="bg-[#1a1a1a] border border-neutral-800 p-6 rounded-2xl shadow-xl flex flex-col items-center text-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-sm" />
                  <div className="h-2 w-16 bg-neutral-600 rounded" />
                  <div className="h-8 w-full bg-white text-black text-[10px] font-bold uppercase rounded-sm flex items-center justify-center">Book Now</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-[#fdfbf7] border border-[#e8e4db] p-6 rounded-2xl shadow-xl flex flex-col items-center text-center gap-4">
                  <div className="w-12 h-12 border-2 border-emerald-800 rounded-full" />
                  <div className="h-2 w-16 bg-emerald-800/20 rounded" />
                  <div className="h-8 w-full bg-emerald-800 rounded-full" />
                </div>
                <div className="bg-background border border-primary p-6 rounded-2xl shadow-xl flex flex-col items-center text-center gap-4 ring-2 ring-primary/20">
                  <div className="w-12 h-12 bg-primary rounded-xl" />
                  <div className="h-2 w-16 bg-primary/40 rounded" />
                  <div className="h-8 w-full bg-primary rounded-xl" />
                </div>
              </div>
            </div>
          </motion.div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Your brand, <br/>front and center.
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Stop sending clients to generic booking portals. Every SalonOS account includes a custom-branded web app that looks like you spent $50,000 on a digital agency.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <Paintbrush className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg">Custom Colors & Fonts</h4>
                  <p className="text-muted-foreground">Match your salon's exact aesthetic so the digital experience mirrors the physical one.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Globe className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg">Custom Domains</h4>
                  <p className="text-muted-foreground">Clients book at <code>booking.yoursalon.com</code> — invisible infrastructure.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <LayoutTemplate className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg">Client App</h4>
                  <p className="text-muted-foreground">A sleek PWA clients can install on their phones for 1-tap rebooking.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
