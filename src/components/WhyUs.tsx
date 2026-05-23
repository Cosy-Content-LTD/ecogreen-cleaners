import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, ShieldCheck, Clock4, Smile } from 'lucide-react';

const pillars = [
  {
    icon: Leaf,
    title: 'Eco-First Approach',
    desc: 'Every product in our kit is biodegradable and certified non-toxic. Better for your family, better for the planet.',
    bg: 'bg-primary/8',
    iconBg: 'bg-primary/15',
    iconColor: 'text-primary',
  },
  {
    icon: ShieldCheck,
    title: 'Fully Insured',
    desc: 'Complete peace of mind — our team is fully insured, DBS checked and trained to the highest professional standards.',
    bg: 'bg-secondary/5',
    iconBg: 'bg-secondary/15',
    iconColor: 'text-secondary',
  },
  {
    icon: Clock4,
    title: 'Reliable Scheduling',
    desc: 'We show up when we say we will — every time. Flexible slots including weekends to fit around your life.',
    bg: 'bg-accent/10',
    iconBg: 'bg-accent/30',
    iconColor: 'text-heading',
  },
  {
    icon: Smile,
    title: '100% Satisfaction',
    desc: 'Not happy with any part of your clean? We&apos;ll come back and put it right — at no extra cost to you.',
    bg: 'bg-primary/8',
    iconBg: 'bg-primary/15',
    iconColor: 'text-primary',
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-28 bg-warm-bg relative overflow-hidden">
      {/* Subtle blob bg decoration */}
      <div className="absolute right-0 top-0 w-96 h-96 opacity-5 pointer-events-none">
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M310,190 C325,270 280,355 200,365 C120,375 45,305 35,225 C25,145 80,65 160,45 C240,25 295,110 310,190 Z"
            fill="#059669"
          />
        </svg>
      </div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 opacity-5 pointer-events-none">
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M330,200 C330,290 270,360 190,365 C110,370 35,300 25,215 C15,130 75,50 155,35 C235,20 330,110 330,200 Z"
            fill="#FCD34D"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-primary">Our Promise</span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-heading mt-3 mb-4">
            The EcoGreen Difference
          </h2>
          <p className="text-lg text-foreground/60 max-w-lg mx-auto">
            Four core commitments that make every clean a premium experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`${p.bg} rounded-3xl p-8 border border-border/30 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group`}
            >
              <div className={`w-14 h-14 rounded-2xl ${p.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <p.icon className={`w-7 h-7 ${p.iconColor}`} />
              </div>
              <h3 className="font-display font-bold text-xl text-heading mb-3">{p.title}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
