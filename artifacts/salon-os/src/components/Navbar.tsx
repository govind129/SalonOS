import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Scissors, Menu, X, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from './theme-provider';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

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
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#ai" className="hover:text-foreground transition-colors">Intelligence</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="#social-proof" className="hover:text-foreground transition-colors">Stories</a>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-4">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-secondary"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
          Sign In
        </Link>
        <Link href="/signup" className="text-sm font-medium px-5 py-2.5 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]">
          Start Free Trial
        </Link>
      </div>

      <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border p-6 flex flex-col gap-4 shadow-2xl md:hidden">
          <a href="#features" onClick={() => setIsOpen(false)} className="text-lg font-medium text-muted-foreground hover:text-foreground">Features</a>
          <a href="#ai" onClick={() => setIsOpen(false)} className="text-lg font-medium text-muted-foreground hover:text-foreground">Intelligence</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="text-lg font-medium text-muted-foreground hover:text-foreground">Pricing</a>
          <hr className="border-border my-2" />
          <Link href="/login" className="text-lg font-medium">Sign In</Link>
          <Link href="/signup" className="text-lg font-medium text-primary">Start Free Trial</Link>
        </div>
      )}
    </motion.nav>
  );
}
