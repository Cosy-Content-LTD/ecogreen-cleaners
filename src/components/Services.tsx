import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Home, Building2, Sparkles, Sofa, Wind, Star } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Cleaning',
    desc: 'Comprehensive home cleaning tailored to your schedule. Every surface, every corner — spotless.',
    features: ['Weekly & fortnightly visits', 'Deep clean packages', 'Move-in/out cleans'],
    accent: 'from-primary/5 to-primary/10',
    border: 'border-primary/20',
  },
  {
    icon: Building2,
    title: 'Commercial Cleaning',
    desc: 'Professional-grade cleaning for offices, retail and business premises across Westminster.',
    features: ['After-hours availability', 'Recurring contracts', 'Eco-certified products'],
    accent: 'from-secondary/5 to-secondary/10',
    border: 'border-secondary/20',
  },
  {
    icon: Sparkles,
    title: 'Deep Clean',
    desc: 'A thorough, intensive clean for when your space needs a full reset — kitchens, bathrooms and beyond.',
    features: ['Limescale removal', 'Oven & appliances', 'Grout & tile treatment'],
    accent: 'from-accent/10 to-accent/20',
    border: 'border-accent/40',
  },
  {
    icon: Sofa,
    title: 'Upholstery & Carpet',
    desc: 'Specialist fabric and carpet cleaning that lifts stains and restores freshness.',
    features: ['Hot water extraction', 'Odour neutralisation', 'Fabric protection'],
    accent: 'from-primary/5 to-primary/10',
    border: 'border-primary/20',
  },
  {
    icon: Wind,
    title: 'Eco-Friendly Products',
    desc: 'We use only certified non-toxic, biodegradable products — safe for families, pets and the planet.',
    features: ['Non-toxic formulas', 'Biodegradable', 'Allergy-friendly'],
    accent: 'from-secondary/5 to-secondary/10',
    border: 'border-secondary/20',
  },
  {
    icon: Star,
    title: 'One-Off & Events',
    desc: 'Post-event, post-renovation or seasonal cleans. Any scale, any space, any time.',
    features: ['Post-party cleans', 'After renovation', 'Seasonal refresh'],
    accent: 'from-accent/10 to-accent/20',
    border: 'border-accent/40',
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="py-28 bg-section-alt">
      <div className="max-w-7xl mx-auto px-6 sm:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-primary">What We Offer</span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-heading mt-3 mb-4 max-w-xl">
            Every Clean, Perfectly Executed
          </h2>
          <p className="text-lg text-foreground/60 max-w-lg">
            From weekly home visits to deep commercial contracts — EcoGreen delivers consistent, premium results across Westminster.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group rounded-3xl bg-gradient-to-br ${svc.accent} border ${svc.border} p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500`}
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svc.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl text-heading mb-3">{svc.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed mb-6">{svc.desc}</p>
              <ul className="space-y-2">
                {svc.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm font-medium text-heading">
                    <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
