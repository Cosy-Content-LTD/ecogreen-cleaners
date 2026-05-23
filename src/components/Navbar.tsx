import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Phone, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const links = ['Services', 'Results', 'Process', 'FAQ', 'Contact'];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border/40' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between h-20">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg">
            <Leaf className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <span className="font-display font-black text-xl text-heading tracking-tight">
            EcoGreen<span className="text-primary"> Cleaners</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-semibold text-foreground/70 hover:text-primary transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="tel:0234567891" className="flex items-center gap-2 text-sm font-bold text-heading hover:text-primary transition-colors">
            <Phone className="w-4 h-4" />
            023 456 7891
          </a>
          <Button
            asChild
            className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-2 shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <a href="#contact">Request Quote</a>
          </Button>
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/98 border-b border-border/40 px-6 pb-6"
          >
            {links.map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-semibold text-foreground/80 hover:text-primary transition-colors border-b border-border/20"
              >
                {link}
              </a>
            ))}
            <Button
              asChild
              className="mt-4 w-full rounded-full bg-primary text-primary-foreground font-bold py-3"
            >
              <a href="#contact">Request Quote</a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
