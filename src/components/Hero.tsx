import { motion } from 'framer-motion';
import { ArrowRight, Shield, Star, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Background image right side */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute right-0 top-0 w-full md:w-3/5 h-full bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1600&q=80')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/10" />
        </div>
      </div>

      {/* Organic blob decoration */}
      <div className="absolute -bottom-32 -left-32 w-96 h-96 opacity-10 z-0">
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M320,200 C320,280 280,350 200,360 C120,370 40,300 30,220 C20,140 80,60 160,40 C240,20 320,120 320,200 Z"
            fill="#059669"
          />
        </svg>
      </div>
      <div className="absolute -top-16 right-0 w-80 h-80 opacity-5 z-0">
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M300,180 C310,250 270,330 200,345 C130,360 55,310 35,240 C15,170 60,85 130,55 C200,25 290,110 300,180 Z"
            fill="#FCD34D"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-32 pb-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-bold uppercase tracking-widest text-primary">10+ Years of Excellence</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-heading leading-[1.05] tracking-tight mb-6"
          >
            Spotless Spaces,{' '}
            <span className="text-primary">Greener</span>{' '}
            London
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-foreground/70 font-medium leading-relaxed mb-10 max-w-xl"
          >
            Premium eco-conscious cleaning for Westminster&apos;s finest homes and spaces. Certified professionals, fully insured &mdash; delivering immaculate results every single visit.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-14"
          >
            <Button
              asChild
              size="lg"
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base px-10 py-6 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 group"
            >
              <a href="#contact">
                Get a Free Quote
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-2 border-primary/30 text-heading font-bold text-base px-10 py-6 hover:border-primary hover:bg-primary/5 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <a href="tel:0234567891">Call 023 456 7891</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-6"
          >
            {[
              { icon: Shield, label: 'Fully Insured' },
              { icon: Star, label: 'Certified Pros' },
              { icon: Clock, label: 'Reliable & On-Time' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-bold text-heading">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" className="w-full block">
          <path
            d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z"
            fill="#F0FDF4"
          />
        </svg>
      </div>
    </section>
  );
}
