import { motion } from 'framer-motion';
import { Paintbrush, Globe, LayoutTemplate, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { useState } from 'react';

const themes = [
  {
    id: 'noir',
    label: 'Noir Studio',
    bg: '#1a1a1a',
    border: '#2a2a2a',
    accent: '#ffffff',
    accentText: '#000000',
    swatch: '#ffffff',
    rounded: 'rounded-sm',
  },
  {
    id: 'rose',
    label: 'Rose & Ivory',
    bg: '#fdfbf7',
    border: '#e8e4db',
    accent: '#9b4a3e',
    accentText: '#ffffff',
    swatch: '#9b4a3e',
    rounded: 'rounded-full',
  },
  {
    id: 'violet',
    label: 'Violet Edge',
    bg: '#0d0d14',
    border: '#7c3aed',
    accent: '#7c3aed',
    accentText: '#ffffff',
    swatch: '#7c3aed',
    rounded: 'rounded-xl',
  },
  {
    id: 'sage',
    label: 'Sage & Stone',
    bg: '#f4f2ee',
    border: '#4a6741',
    accent: '#4a6741',
    accentText: '#ffffff',
    swatch: '#4a6741',
    rounded: 'rounded-full',
  },
];

export function WhiteLabel() {
  const [activeTheme, setActiveTheme] = useState(themes[0]);

  return (
    <section className="py-32 border-y border-border/30 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Interactive mockup */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative"
          >
            <div className="absolute inset-0 bg-accent/15 blur-[100px] rounded-full pointer-events-none" />

            {/* Theme picker */}
            <div className="relative mb-6 flex items-center gap-3 flex-wrap">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Pick a brand style:</span>
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTheme(t)}
                  aria-label={t.label}
                  title={t.label}
                  className={`w-7 h-7 rounded-full border-2 transition-all hover:scale-110 ${activeTheme.id === t.id ? 'border-primary scale-110 shadow-[0_0_10px_rgba(124,58,237,0.5)]' : 'border-transparent'}`}
                  style={{ backgroundColor: t.swatch }}
                />
              ))}
            </div>

            {/* Live mockup card */}
            <motion.div
              key={activeTheme.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border"
              style={{ backgroundColor: activeTheme.bg, borderColor: activeTheme.border }}
            >
              {/* Fake browser bar */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b" style={{ borderColor: activeTheme.border }}>
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                <div className="ml-3 flex-1 rounded text-[10px] px-3 py-0.5 opacity-50 text-center" style={{ backgroundColor: activeTheme.accent + '18', color: activeTheme.accent }}>
                  booking.{activeTheme.label.toLowerCase().replace(/\s+/g, '')}.com
                </div>
              </div>
              {/* Mockup body */}
              <div className="p-8 flex flex-col items-center text-center gap-5">
                {/* Logo placeholder */}
                <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg" style={{ backgroundColor: activeTheme.accent + '20', color: activeTheme.accent, border: `2px solid ${activeTheme.accent}40` }}>
                  {activeTheme.label.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-lg mb-1" style={{ color: activeTheme.accent === '#ffffff' ? '#fff' : activeTheme.accent }}>{activeTheme.label}</div>
                  <div className="text-xs opacity-50" style={{ color: activeTheme.accent }}>Premium Beauty Studio</div>
                </div>
                {/* Fake service list */}
                <div className="w-full space-y-2">
                  {['Signature Cut', 'Color + Highlight', 'Brazilian Blowout'].map((s) => (
                    <div key={s} className="flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm" style={{ borderColor: activeTheme.border, color: activeTheme.accent === '#ffffff' ? '#ccc' : '#666' }}>
                      <span>{s}</span>
                      <span style={{ color: activeTheme.accent }}>Book →</span>
                    </div>
                  ))}
                </div>
                <button
                  className={`w-full py-3 text-sm font-bold tracking-wide transition-opacity hover:opacity-90 ${activeTheme.rounded}`}
                  style={{ backgroundColor: activeTheme.accent, color: activeTheme.accentText }}
                >
                  Book Appointment
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Your brand, <br/>front and center.
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Stop sending clients to generic booking portals. Every SalonOS account includes a custom-branded web app that looks like you spent $50,000 on a digital agency.
            </p>

            <div className="space-y-8 mb-10">
              <div className="flex gap-4">
                <Paintbrush className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-lg">Custom Colors &amp; Fonts</h4>
                  <p className="text-muted-foreground">Match your salon's exact aesthetic so the digital experience mirrors the physical one.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Globe className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-lg">Custom Domains</h4>
                  <p className="text-muted-foreground">Clients book at <code className="text-sm bg-secondary px-1.5 py-0.5 rounded">booking.yoursalon.com</code> — invisible infrastructure.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <LayoutTemplate className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-lg">Client PWA</h4>
                  <p className="text-muted-foreground">A sleek installable app clients add to their phone home screen for 1-tap rebooking.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]"
              >
                Try it free <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 bg-secondary text-foreground px-6 py-3 rounded-xl font-semibold hover:bg-secondary/80 transition-colors"
              >
                Book a demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
