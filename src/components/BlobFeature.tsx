import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const highlights = [
  'Certified eco-friendly cleaning products',
  'Fully insured — zero risk to you',
  'Background-checked, trained professionals',
  'Flexible scheduling 7 days a week',
  'Satisfaction guarantee on every visit',
  'Serving Pall Mall & wider Westminster',
];

export default function BlobFeature() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-28 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Blob image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative flex items-center justify-center"
          >
            {/* Organic blob shape as SVG clip path */}
            <div className="relative w-full max-w-md mx-auto">
              <svg
                viewBox="0 0 500 500"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 w-full h-full"
              >
                <defs>
                  <clipPath id="blobClip">
                    <path d="M430,260 C440,340 390,430 310,455 C230,480 130,460 75,395 C20,330 15,220 55,145 C95,70 195,30 275,40 C355,50 420,180 430,260 Z" />
                  </clipPath>
                </defs>
                <image
                  href="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1600&q=80"
                  x="0" y="0" width="500" height="500"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#blobClip)"
                />
              </svg>

              {/* Blob background accent */}
              <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" className="w-full opacity-20 -z-10 absolute inset-0">
                <path
                  d="M450,270 C462,355 410,445 325,468 C240,491 135,468 78,400 C21,332 18,218 60,140 C102,62 205,22 288,34 C371,46 438,185 450,270 Z"
                  fill="#059669"
                />
              </svg>

              {/* Spacer for layout */}
              <div className="aspect-square" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute bottom-8 -right-4 bg-white rounded-2xl shadow-xl border border-border/40 p-4 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-xs font-semibold text-foreground/50 uppercase tracking-wide">Fully Insured</div>
                <div className="text-sm font-black text-heading">Certified Professionals</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute top-10 -right-2 bg-accent rounded-2xl shadow-lg p-4"
            >
              <div className="text-xs font-bold text-heading uppercase tracking-wide">10+ Years</div>
              <div className="text-sm font-black text-heading">of Clean Results</div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="text-sm font-bold uppercase tracking-widest text-primary">Why EcoGreen</span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-heading mt-3 mb-6 leading-tight">
              Clean You Can Trust,<br />
              <span className="text-primary">Results You&apos;ll See</span>
            </h2>
            <p className="text-lg text-foreground/60 leading-relaxed mb-8">
              We&apos;re not just cleaners — we&apos;re professionals who care about your space, your health, and the environment. Every product we use is eco-certified, and every cleaner is trained, vetted and insured.
            </p>

            <ul className="space-y-4 mb-10">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-base font-semibold text-heading">{item}</span>
                </motion.li>
              ))}
            </ul>

            <Button
              asChild
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-6 shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <a href="#contact">Book Your Clean Today</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
