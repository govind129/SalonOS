import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Scissors, Menu, X, Moon, Sun, Settings } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from './theme-provider';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  // "system" resolves to dark in most cases; treat anything that isn't explicitly "light" as dark
  const isDark = theme !== 'light';

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Intelligence', href: '#ai' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Stories', href: '#social-proof' },
  ];

  const handleAnchorClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith('#')) {
      const el = document.getElementById(href.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-background/70 border-b border-border/50"
    >
      <div className="flex items-center gap-12">
        <Link href="/" className="flex items-center gap-2 text-xl font-display font-bold group">
          <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
            <Scissors className="w-5 h-5 text-primary" />
          </div>
          Salon<span className="text-primary font-bold">OS</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => { e.preventDefault(); handleAnchorClick(href); }}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      <div className="hidden md:flex items-center gap-3">
        <button
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          aria-label="Toggle theme"
          className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-secondary"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <Link href="/settings"
          aria-label="Admin settings"
          className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-secondary"
        >
          <Settings className="w-4 h-4" />
        </Link>
        <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors px-2">
          Sign In
        </Link>
        <Link href="/signup" className="text-sm font-medium px-5 py-2.5 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]">
          Start Free Trial
        </Link>
      </div>

      <button
        className="md:hidden text-foreground p-2 rounded-lg hover:bg-secondary transition-colors"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border p-6 flex flex-col gap-4 shadow-2xl md:hidden"
        >
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => { e.preventDefault(); handleAnchorClick(href); }}
              className="text-lg font-medium text-muted-foreground hover:text-foreground cursor-pointer"
            >
              {label}
            </a>
          ))}
          <hr className="border-border my-2" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Theme</span>
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
            >
              {isDark ? <><Sun className="w-3.5 h-3.5" /> Light</> : <><Moon className="w-3.5 h-3.5" /> Dark</>}
            </button>
          </div>
          <Link href="/login" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Sign In</Link>
          <Link href="/signup" className="text-lg font-medium text-primary" onClick={() => setIsOpen(false)}>Start Free Trial</Link>
          <Link href="/settings" className="flex items-center gap-2 text-sm text-muted-foreground" onClick={() => setIsOpen(false)}>
            <Settings className="w-4 h-4" /> Admin Settings
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
}
