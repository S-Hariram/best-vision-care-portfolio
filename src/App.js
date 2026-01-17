// src/App.jsx
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; // Custom styles
import AboutUs from './components/AboutUs';
import VisionMission from './components/VisionMission';
import Services from './components/Services';
import Brands from './components/Brands';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import ContactFAB from './components/ContactFAB';
import LandingPage from './components/LandingPage';
import IntroAnimation from './components/IntroAnimation';
import SectionWrapper from './components/SectionWrapper';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic'
    });

    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Clean up
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-[#020617] min-h-screen text-slate-200 selection:bg-blue-500/30">
      <AnimatePresence mode="wait">
        {loading && (
          <IntroAnimation onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar />

          <main className="relative z-10">
            {/* Landing Page without wrapper for immediate impact, 
                 but we fade it in via the parent motion.div */}
            <LandingPage />

            <div className="relative z-20 space-y-0">
              <SectionWrapper delay={0.1}>
                <AboutUs />
              </SectionWrapper>

              <SectionWrapper delay={0.1}>
                <VisionMission />
              </SectionWrapper>

              <SectionWrapper delay={0.1}>
                <Services />
              </SectionWrapper>

              <SectionWrapper delay={0.1}>
                <Brands />
              </SectionWrapper>

              <SectionWrapper delay={0.1}>
                <WhyChooseUs />
              </SectionWrapper>

              <SectionWrapper delay={0.1}>
                <Testimonials />
              </SectionWrapper>

              <SectionWrapper delay={0.1}>
                <Contact />
              </SectionWrapper>
            </div>
          </main>

          <ContactFAB />
          <Footer />
        </motion.div>
      )}
    </div>
  );
}

export default App;
