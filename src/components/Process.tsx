import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ClipboardList, Calendar, Sparkles, ThumbsUp } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: ClipboardList,
    title: 'Request a Quote',
    desc: 'Fill out our quick form or call us. We&apos;ll discuss your needs and provide a transparent, no-obligation quote.',
  },
  {
    num: '02',
    icon: Calendar,
    title: 'Choose Your Schedule',
    desc: 'Pick a date and time that works for you. We offer flexible slots 7 days a week including evenings.',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'We Clean & Transform',
    desc: 'Our certified team arrives on time, fully equipped with eco-friendly products, and delivers an immaculate result.',
  },
  {
    num: '04',
    icon: ThumbsUp,
    title: 'Enjoy Your Space',
    desc: 'Relax in your spotless, fresh-smelling space. Not satisfied? We&apos;ll fix it — guaranteed.',
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="process" className="py-28 bg-secondary relative overflow-hidden">
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)`,
        backgroundSize: '32px 32px',
      }} />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-accent">How It Works</span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-primary-foreground mt-3 mb-4">
            From Quote to Spotless
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-lg mx-auto">
            Four simple steps to a cleaner, fresher space.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-primary-foreground/20 z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative z-10 bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:bg-white/15 hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-primary-foreground/10 border-2 border-primary-foreground/30 flex items-center justify-center group-hover:border-accent transition-colors duration-300">
                  <step.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="font-display font-black text-3xl text-accent/70">{step.num}</span>
              </div>
              <h3 className="font-display font-bold text-xl text-primary-foreground mb-3">{step.title}</h3>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
