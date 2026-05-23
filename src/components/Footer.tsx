import { Leaf, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const links = [
    { heading: 'Services', items: ['Residential Cleaning', 'Commercial Cleaning', 'Deep Clean', 'Carpet & Upholstery', 'One-Off Cleans', 'Eco Products'] },
    { heading: 'Company', items: ['About Us', 'Our Process', 'Why EcoGreen', 'Service Areas', 'FAQ', 'Contact'] },
  ];

  return (
    <footer className="bg-secondary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
              </div>
              <span className="font-display font-black text-xl text-primary-foreground">
                EcoGreen<span className="text-accent"> Cleaners</span>
              </span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed max-w-xs mb-6">
              Premium eco-conscious cleaning for Westminster&apos;s finest homes and businesses. Certified, insured, and trusted for over a decade.
            </p>
            <div className="flex items-center gap-2 text-sm font-bold text-primary-foreground/80 mb-3">
              <Phone className="w-4 h-4 text-accent" />
              <a href="tel:0234567891" className="hover:text-accent transition-colors">023 456 7891</a>
            </div>
            <div className="flex items-start gap-2 text-sm text-primary-foreground/60">
              <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>36-39 Pall Mall, Westminster, London SW1Y 5HD</span>
            </div>
          </div>

          {links.map(group => (
            <div key={group.heading}>
              <div className="font-bold text-sm uppercase tracking-widest text-accent mb-5">{group.heading}</div>
              <ul className="space-y-3">
                {group.items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/40">
            &copy; {new Date().getFullYear()} EcoGreen Cleaners. All rights reserved. Fully insured &amp; certified professionals.
          </p>
          <div className="flex items-center gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-heading flex items-center justify-center text-primary-foreground/60 transition-all duration-200 hover:scale-110"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
