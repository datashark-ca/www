import Nav from '@/components/Nav';
import Hero from '@/components/sections/Hero';
import ProofBar from '@/components/sections/ProofBar';
import Services from '@/components/sections/Services';
import ROICalculator from '@/components/sections/ROICalculator';
import AIDemo from '@/components/sections/AIDemo';
import CaseStudies from '@/components/sections/CaseStudies';
import Process from '@/components/sections/Process';
import Integrations from '@/components/sections/Integrations';
import FAQ from '@/components/sections/FAQ';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/ui/RevealObserver';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProofBar />
        <Services />
        <ROICalculator />
        <AIDemo />
        <CaseStudies />
        <Process />
        <Integrations />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
