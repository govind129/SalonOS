import { motion } from 'framer-motion';
import { Scissors, ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function Login() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute top-[-20%] right-[-10%] w-[45%] h-[45%] bg-primary/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm relative z-10"
      >
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-10 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <div className="flex items-center gap-2 mb-8">
          <div className="bg-primary/10 p-2 rounded-xl">
            <Scissors className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xl font-bold">Salon<span className="text-primary">OS</span></span>
        </div>

        <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
        <p className="text-muted-foreground mb-8">Sign in to your SalonOS workspace.</p>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Email</label>
            <input
              type="email"
              className="w-full bg-secondary/50 border border-border/60 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="you@mysalon.com"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium">Password</label>
              <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
            </div>
            <input
              type="password"
              className="w-full bg-secondary/50 border border-border/60 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground rounded-xl py-3.5 font-semibold hover:bg-primary/90 transition-all hover:shadow-[0_0_24px_rgba(168,85,247,0.4)] mt-2"
          >
            Sign in
          </button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          New to SalonOS?{' '}
          <Link href="/signup" className="text-primary hover:underline">Start your free trial</Link>
        </p>
      </motion.div>
    </div>
  );
}
