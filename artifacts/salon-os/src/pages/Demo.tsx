import { motion } from 'framer-motion';
import { Scissors, ArrowLeft, Calendar, CheckCircle2 } from 'lucide-react';
import { Link } from 'wouter';
import { useState } from 'react';

const times = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM'];

export default function Demo() {
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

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

        {!booked ? (
          <>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-border/50 text-sm font-medium mb-6">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">30-minute personalized walkthrough</span>
            </div>

            <h1 className="text-3xl font-bold mb-3">See SalonOS in action</h1>
            <p className="text-muted-foreground mb-8">
              Book a live demo with one of our product specialists. We'll walk through your specific workflows.
            </p>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); if (selectedTime) setBooked(true); }}>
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
                <label className="text-sm font-medium mb-3 block">Pick a time — Thursday, July 10</label>
                <div className="grid grid-cols-3 gap-2">
                  {times.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTime(t)}
                      className={`py-2.5 text-sm rounded-xl border transition-all ${
                        selectedTime === t
                          ? 'bg-primary text-primary-foreground border-primary shadow-[0_0_16px_rgba(168,85,247,0.3)]'
                          : 'bg-secondary/50 border-border/60 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={!selectedTime}
                className="w-full bg-primary text-primary-foreground rounded-xl py-3.5 font-semibold hover:bg-primary/90 transition-all hover:shadow-[0_0_24px_rgba(168,85,247,0.4)] disabled:opacity-40 disabled:cursor-not-allowed mt-2"
              >
                Book demo{selectedTime ? ` at ${selectedTime}` : ''}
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
            <h2 className="text-2xl font-bold mb-3">Demo booked for {selectedTime}.</h2>
            <p className="text-muted-foreground mb-8">
              Check your inbox for a calendar invite. We're looking forward to showing you what SalonOS can do.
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
