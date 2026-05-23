import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Are your cleaning products safe for children and pets?',
    a: 'Absolutely. We exclusively use certified eco-friendly, biodegradable, and non-toxic products. Everything we bring into your home is safe for the whole family, including pets.',
  },
  {
    q: 'Do I need to be home during the clean?',
    a: 'Not at all. Many of our regular clients provide us with a key or entry code. Our fully vetted and insured team will take care of everything and leave your space spotless.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We primarily serve Westminster, St. James\'s, Pall Mall and the surrounding City of Westminster area. Contact us to confirm coverage for your specific address.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Simply fill out the contact form below or call us on 023 456 7891. We\'ll discuss your requirements and provide a transparent, no-obligation quote — usually same day.',
  },
  {
    q: 'What if I\'m not satisfied with the clean?',
    a: 'We stand behind every visit with a 100% satisfaction guarantee. If you\'re not happy with any aspect, let us know within 24 hours and we\'ll return to make it right — free of charge.',
  },
  {
    q: 'Do you offer recurring cleaning contracts?',
    a: 'Yes — we offer weekly, fortnightly and monthly plans for both residential and commercial clients. Recurring clients receive priority scheduling and preferential rates.',
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border border-border/40 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-section-alt transition-colors duration-200 group"
      >
        <span className="font-bold text-heading text-base pr-4">{q}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
          open ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary group-hover:bg-primary/20'
        }`}>
          {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-6 text-sm text-foreground/60 leading-relaxed border-t border-border/20 pt-4">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="faq" className="py-28 bg-section-alt">
      <div className="max-w-4xl mx-auto px-6 sm:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-primary">FAQ</span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-heading mt-3 mb-4">
            Questions Answered
          </h2>
          <p className="text-lg text-foreground/60 max-w-lg mx-auto">
            Everything you need to know before booking your first clean.
          </p>
        </motion.div>

        {inView && (
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.q} {...faq} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
