import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ServiceArea() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-28 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-bold uppercase tracking-widest text-primary">Where We Operate</span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-heading mt-3 mb-6 leading-tight">
              Serving the Heart of Westminster
            </h2>
            <p className="text-lg text-foreground/60 leading-relaxed mb-8">
              Based at the iconic Pall Mall, we service Westminster, St. James&apos;s and the wider City of Westminster. Whether you&apos;re a resident, a business, or a venue — we&apos;re right on your doorstep.
            </p>

            <div className="space-y-5 mb-10">
              <div className="flex items-start gap-4 p-5 bg-section-alt rounded-2xl border border-border/40">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-heading text-sm mb-1">Primary Location</div>
                  <div className="text-sm text-foreground/60">Army and Navy Club (The Rag), 36-39 Pall Mall, St. James&apos;s, Westminster, London SW1Y 5HD</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-section-alt rounded-2xl border border-border/40">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-heading text-sm mb-1">Phone</div>
                  <a href="tel:0234567891" className="text-sm text-primary font-bold hover:underline">023 456 7891</a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-section-alt rounded-2xl border border-border/40">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-heading text-sm mb-1">Availability</div>
                  <div className="text-sm text-foreground/60">7 days a week &bull; Early mornings &amp; evenings available</div>
                </div>
              </div>
            </div>

            <Button
              asChild
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-6 shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <a href="#contact">Get a Quote for Your Area</a>
            </Button>
          </motion.div>

          {/* Image with blob */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl border border-border/20">
              <img
                src="https://images.unsplash.com/photo-1563453392212-326f5e854473?w=1200&q=80"
                alt="Professional cleaning service in Westminster"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4">
                  <div className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Service Zone</div>
                  <div className="font-black text-heading text-lg">Westminster &amp; St. James&apos;s</div>
                  <div className="text-xs text-foreground/50 mt-0.5">Greater London, SW1 area</div>
                </div>
              </div>
            </div>

            {/* Blob accent behind image */}
            <div className="absolute -z-10 -bottom-8 -right-8 w-72 h-72 opacity-20">
              <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M315,195 C330,275 285,360 200,370 C115,380 40,310 30,225 C20,140 78,60 160,42 C242,24 300,115 315,195 Z"
                  fill="#059669"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
