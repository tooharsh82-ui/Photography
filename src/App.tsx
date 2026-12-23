import {MotionConfig} from 'motion/react';
import {About} from './components/About';
import {ClientWords} from './components/ClientWords';
import {Contact} from './components/Contact';
import {Faq} from './components/Faq';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {Gallery} from './components/Gallery';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {Services} from './components/Services';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111111]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#7C3AED] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <Header />

        <main id="main-content">
          <Hero />
          <About />
          <Gallery />
          <Services />
          <ClientWords />
          <Faq />
          <Contact />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
