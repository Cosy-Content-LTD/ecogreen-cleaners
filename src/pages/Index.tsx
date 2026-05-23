import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Outcomes from '@/components/Outcomes';
import Services from '@/components/Services';
import WhyUs from '@/components/WhyUs';
import Process from '@/components/Process';
import BlobFeature from '@/components/BlobFeature';
import ServiceArea from '@/components/ServiceArea';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Index() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Outcomes />
      <Services />
      <BlobFeature />
      <WhyUs />
      <Process />
      <ServiceArea />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
