import { motion } from 'framer-motion';
import { Scissors, ArrowLeft, Mail, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Link } from 'wouter';
import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg relative z-10"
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

        {!submitted ? (
          <>
            <h1 className="text-3xl font-bold mb-3">Talk to our team</h1>
            <p className="text-muted-foreground mb-8">
              Whether you're evaluating for a single location or a 50-salon franchise, we'll find the right setup for you.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Mail, label: 'Email us', sub: 'hello@salonos.com' },
                { icon: MessageSquare, label: 'Live chat', sub: 'Avg. 2 min response' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="bg-secondary/40 border border-border/60 rounded-2xl p-4 flex flex-col gap-2">
                  <Icon className="w-5 h-5 text-primary" />
                  <p className="font-medium text-sm">{label}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              ))}
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">First name</label>
                  <input required type="text" className="w-full bg-secondary/50 border border-border/60 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Jane" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Last name</label>
                  <input required type="text" className="w-full bg-secondary/50 border border-border/60 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Smith" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">Work email</label>
                <input required type="email" className="w-full bg-secondary/50 border border-border/60 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" placeholder="jane@mysalon.com" />
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">How many locations?</label>
                <select className="w-full bg-secondary/50 border border-border/60 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all">
                  <option>1 location</option>
                  <option>2–5 locations</option>
                  <option>6–20 locations</option>
                  <option>20+ locations</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-secondary/50 border border-border/60 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  placeholder="Tell us about your salon and what you're looking to solve..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground rounded-xl py-3.5 font-semibold hover:bg-primary/90 transition-all hover:shadow-[0_0_24px_rgba(168,85,247,0.4)] mt-2"
              >
                Send message
              </button>
            </form>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="w-16 h-16 bg-primary/15 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Message received.</h2>
            <p className="text-muted-foreground mb-8">
              Someone from our team will reach out within one business day.
            </p>
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to home
            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
