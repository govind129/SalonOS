import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Target, BrainCircuit, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

type ChatState = 'idle' | 'gap-prompt' | 'gap-sent' | 'churn-prompt' | 'churn-sent';

export function AIFeatures() {
  const [chatState, setChatState] = useState<ChatState>('gap-prompt');

  const handleYes = () => {
    if (chatState === 'gap-prompt') setChatState('gap-sent');
    else if (chatState === 'churn-prompt') setChatState('churn-sent');
  };

  const handleIgnore = () => {
    if (chatState === 'gap-prompt') setChatState('churn-prompt');
    else setChatState('gap-prompt');
  };

  const handleNext = () => {
    setChatState(chatState === 'gap-sent' ? 'churn-prompt' : 'gap-prompt');
  };

  return (
    <section id="ai" className="py-32 bg-secondary/30 relative overflow-hidden">
      {/* Decorative background lines */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <svg className="absolute w-full h-full opacity-[0.03] text-foreground" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="ai-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ai-grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              SalonOS Brain
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
              Software that <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">thinks</span> alongside you.
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Most software just stores your data. SalonOS learns from it. Our AI engine analyzes millions of booking patterns to optimize your schedule, fill gaps, and boost your bottom line automatically.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: <Zap className="w-5 h-5" />, title: "Smart Gap Filling", text: "Automatically suggests the perfect services to fit into awkward 45-minute calendar gaps." },
                { icon: <Target className="w-5 h-5" />, title: "Churn Prediction", text: "Identifies regulars who are likely to drift away, sending them a personalized offer before they go." },
                { icon: <BrainCircuit className="w-5 h-5" />, title: "Dynamic Pricing", text: "Optionally surge prices for your most in-demand times or stylists, just like ride-sharing apps." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex gap-4"
                >
                  <div className="mt-1 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">{item.title}</h4>
                    <p className="text-muted-foreground">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
            <div className="relative bg-card border border-border/50 rounded-3xl p-6 shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-6 border-b border-border/50 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                    AI
                  </div>
                  <div>
                    <div className="font-semibold">SalonOS Assistant</div>
                    <div className="text-xs text-emerald-500 flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Active — optimizing your schedule
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setChatState('gap-prompt')}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors border border-border/60 rounded-full px-3 py-1 hover:border-primary/40"
                >
                  Reset
                </button>
              </div>

              {/* Chat messages */}
              <div className="space-y-4 min-h-[200px]">
                <AnimatePresence mode="wait">

                  {/* GAP FILLING prompt */}
                  {chatState === 'gap-prompt' && (
                    <motion.div key="gap-prompt" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
                      <div className="bg-secondary/50 p-4 rounded-xl rounded-tl-sm text-sm border border-border/50">
                        <p className="text-muted-foreground mb-2 text-xs uppercase tracking-wide font-medium">Gap detected — 2:00 PM tomorrow</p>
                        <p className="font-medium">45-minute opening between Sarah's color and cut. I found 3 waitlisted clients who'd fit a quick blowout. Should I text them?</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={handleYes}
                          className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                        >
                          Yes, text them
                        </button>
                        <button
                          onClick={handleIgnore}
                          className="px-4 py-2 rounded-full bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
                        >
                          Skip for now
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* GAP FILLING success */}
                  {chatState === 'gap-sent' && (
                    <motion.div key="gap-sent" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
                      <div className="bg-secondary/50 p-4 rounded-xl rounded-tl-sm text-sm border border-border/50">
                        <p className="text-muted-foreground mb-2 text-xs uppercase tracking-wide font-medium">Texts sent to 3 clients</p>
                        <p className="font-medium">Emma booked the 2:00 PM slot within 4 minutes.</p>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        <div>
                          <p className="font-semibold text-sm text-emerald-500">Revenue recovered: +$65.00</p>
                          <p className="text-xs text-muted-foreground">Gap would have been empty without AI</p>
                        </div>
                      </div>
                      <button
                        onClick={handleNext}
                        className="text-xs text-primary hover:underline"
                      >
                        See next suggestion →
                      </button>
                    </motion.div>
                  )}

                  {/* CHURN prompt */}
                  {chatState === 'churn-prompt' && (
                    <motion.div key="churn-prompt" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
                      <div className="bg-secondary/50 p-4 rounded-xl rounded-tl-sm text-sm border border-border/50">
                        <p className="text-muted-foreground mb-2 text-xs uppercase tracking-wide font-medium">Churn risk — high confidence</p>
                        <p className="font-medium">Jessica hasn't booked in 8 weeks. She used to come every 4. Want me to send her a "We miss you" offer with 15% off?</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={handleYes}
                          className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                        >
                          Send the offer
                        </button>
                        <button
                          onClick={handleIgnore}
                          className="px-4 py-2 rounded-full bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
                        >
                          Not now
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* CHURN success */}
                  {chatState === 'churn-sent' && (
                    <motion.div key="churn-sent" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
                      <div className="bg-secondary/50 p-4 rounded-xl rounded-tl-sm text-sm border border-border/50">
                        <p className="text-muted-foreground mb-2 text-xs uppercase tracking-wide font-medium">Offer sent to Jessica</p>
                        <p className="font-medium">She opened it 2 minutes ago and just booked a color + cut for next Thursday.</p>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        <div>
                          <p className="font-semibold text-sm text-emerald-500">Client retained — booking value: $180</p>
                          <p className="text-xs text-muted-foreground">Would have been lost without churn detection</p>
                        </div>
                      </div>
                      <button
                        onClick={handleNext}
                        className="text-xs text-primary hover:underline"
                      >
                        See next suggestion →
                      </button>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
