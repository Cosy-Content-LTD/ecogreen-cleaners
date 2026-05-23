import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, Home, Users, Award } from 'lucide-react';

const stats = [
  { value: '10+', label: 'Years Serving London', icon: Award, color: 'bg-primary/10 text-primary' },
  { value: '500+', label: 'Happy Clients', icon: Users, color: 'bg-accent/20 text-heading' },
  { value: '98%', label: 'Client Retention Rate', icon: TrendingUp, color: 'bg-primary/10 text-primary' },
  { value: '5★', label: 'Average Rating', icon: Home, color: 'bg-accent/20 text-heading' },
];

const outcomes = [
  {
    before: 'Dusty, cluttered living rooms that feel draining',
    after: 'Bright, fresh spaces where you can breathe and relax',
    image: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80',
    tag: 'Home Deep Clean',
  },
  {
    before: 'Grimy kitchens slowing down your daily routine',
    after: 'Gleaming surfaces that spark joy every morning',
    image: 'https://images.unsplash.com/photo-1527515637347-bd4c43a67ca3?w=1200&q=80',
    tag: 'Kitchen Transformation',
  },
  {
    before: 'Office spaces that dampen productivity',
    after: 'Immaculate professional environments your team loves',
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=1200&q=80',
    tag: 'Commercial Clean',
  },
];

function StatCard({ value, label, icon: Icon, color, index }: typeof stats[0] & { index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className={`w-14 h-14 rounded-2xl ${color.split(' ')[0]} flex items-center justify-center mx-auto mb-4`}>
        <Icon className={`w-7 h-7 ${color.split(' ')[1]}`} />
      </div>
      <div className="font-display font-black text-5xl text-primary mb-1">{value}</div>
      <div className="text-sm font-semibold text-foreground/60 uppercase tracking-wide">{label}</div>
    </motion.div>
  );
}

export default function Outcomes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="results" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-24 p-10 bg-white rounded-3xl border border-border/40 shadow-sm">
          {stats.map((s, i) => <StatCard key={s.label} {...s} index={i} />)}
        </div>

        {/* Outcomes narrative */}
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="text-sm font-bold uppercase tracking-widest text-primary">Real Results</span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-heading mt-3 mb-4">What Our Clients Experience</h2>
            <p className="text-lg text-foreground/60 max-w-xl mx-auto">Before EcoGreen enters, there&apos;s a problem. When we leave, there&apos;s a transformation.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {outcomes.map((item, i) => (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group rounded-3xl overflow-hidden border border-border/40 bg-white shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.tag}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full px-3 py-1 mb-4">{item.tag}</span>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-0.5 bg-red-400 rounded" />
                      </div>
                      <p className="text-sm text-foreground/60 font-medium line-through">{item.before}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <p className="text-sm text-heading font-bold">{item.after}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
