import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Link } from 'wouter';

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-border/50 text-sm font-medium mb-8 backdrop-blur-sm"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-muted-foreground">Introducing SalonOS 2.0 with Auto-Predict</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight max-w-5xl leading-[1.1] mb-8"
        >
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary bg-300% animate-gradient">AI Operating System</span> for Modern Salons
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-3xl mb-12 font-light leading-relaxed"
        >
          Replace 12 fragmented tools with one intelligent platform. SalonOS handles bookings, inventory, and growth—so you can focus on the art.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Link href="/signup" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-foreground text-background dark:bg-primary dark:text-primary-foreground px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform">
            Start your free trial <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/demo" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-secondary/50 text-foreground border border-border/50 px-8 py-4 rounded-full text-lg font-semibold hover:bg-secondary transition-colors backdrop-blur-sm">
            View Live Demo
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 flex items-center justify-center gap-6 text-sm text-muted-foreground"
        >
          <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> No credit card required</span>
          <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> 14-day free trial</span>
          <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Free white-glove migration</span>
        </motion.div>
      </div>

      {/* Abstract Hero Image / Dashboard Mockup */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-6xl mx-auto mt-20 px-6 relative z-20"
      >
        <div className="aspect-[16/9] rounded-2xl md:rounded-[2rem] border border-border/50 bg-card shadow-2xl overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
          <div className="w-full h-12 bg-secondary/30 border-b border-border/50 flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="p-8 grid grid-cols-12 gap-6 h-full opacity-80 group-hover:opacity-100 transition-opacity duration-700">
            {/* Sidebar Mock */}
            <div className="col-span-3 h-full border-r border-border/50 flex flex-col gap-4">
              <div className="h-8 w-2/3 bg-primary/20 rounded-lg mb-4" />
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-4 w-full bg-secondary rounded" />
              ))}
            </div>
            {/* Main Content Mock */}
            <div className="col-span-9 h-full flex flex-col gap-6">
              <div className="flex gap-4">
                <div className="h-24 w-1/3 bg-secondary/50 rounded-xl border border-border/50" />
                <div className="h-24 w-1/3 bg-primary/10 rounded-xl border border-primary/20 relative overflow-hidden">
                  <div className="absolute top-2 right-2 text-primary text-xs">▲ +14%</div>
                </div>
                <div className="h-24 w-1/3 bg-secondary/50 rounded-xl border border-border/50" />
              </div>
              <div className="h-full w-full bg-secondary/30 rounded-xl border border-border/50 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:2rem_2rem]" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
