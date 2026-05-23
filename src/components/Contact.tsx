import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 bg-background relative overflow-hidden">
      {/* Blob decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] opacity-5 pointer-events-none">
        <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M420,250 C430,340 375,430 285,455 C195,480 100,445 55,365 C10,285 20,165 80,95 C140,25 240,10 320,50 C400,90 410,160 420,250 Z"
            fill="#059669"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-bold uppercase tracking-widest text-primary">Get In Touch</span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-heading mt-3 mb-6 leading-tight">
              Ready for a Spotless Space?
            </h2>
            <p className="text-lg text-foreground/60 leading-relaxed mb-10">
              Request your free quote today. No obligation, no pressure — just a fast, friendly response from our team within hours.
            </p>

            <div className="space-y-5">
              <a
                href="tel:0234567891"
                className="flex items-center gap-4 p-5 bg-section-alt rounded-2xl border border-border/40 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-foreground/40">Call Us</div>
                  <div className="font-black text-heading text-lg">023 456 7891</div>
                </div>
              </a>

              <div className="flex items-start gap-4 p-5 bg-section-alt rounded-2xl border border-border/40">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-foreground/40 mb-1">Address</div>
                  <div className="text-sm font-semibold text-heading leading-snug">Army and Navy Club (The Rag)<br />36-39 Pall Mall, Westminster<br />London SW1Y 5HD</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {submitted ? (
              <div className="bg-white rounded-3xl border border-primary/20 shadow-xl p-12 text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-display font-black text-2xl text-heading mb-3">Message Sent!</h3>
                <p className="text-foreground/60">Thank you — we&apos;ll be in touch within a few hours to discuss your cleaning needs.</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl border border-border/40 shadow-xl p-8 sm:p-10 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-heading mb-2">Full Name</label>
                    <Input
                      required
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="rounded-xl border-border/60 focus:border-primary focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-heading mb-2">Email</label>
                    <Input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="rounded-xl border-border/60 focus:border-primary focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-heading mb-2">Phone Number</label>
                  <Input
                    type="tel"
                    placeholder="07700 000000"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    className="rounded-xl border-border/60 focus:border-primary focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-heading mb-2">Tell Us About Your Space</label>
                  <Textarea
                    required
                    rows={4}
                    placeholder="Describe your cleaning needs, property type, frequency..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="rounded-xl border-border/60 focus:border-primary focus:ring-primary/20 resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-base shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 group"
                >
                  Send Request
                  <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <p className="text-xs text-center text-foreground/40">No obligation &bull; We respond within hours &bull; Fully insured</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
