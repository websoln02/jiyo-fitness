import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";

// Section Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import ServicesGrid from "./components/ServicesGrid";
import Membership from "./components/Membership";
import TransformationShowcase from "./components/TransformationShowcase";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import OnlineClasses from "./components/OnlineClasses";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Global Static Constants
import { BUSINESS_INFO } from "./data";

export default function App() {
  const [showFloatTriggers, setShowFloatTriggers] = useState(false);

  // Monitor viewport scrolls to activate back-to-top and floating badges
  useEffect(() => {
    const handleScroll = () => {
      setShowFloatTriggers(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth navigation scroll trigger with layout offset
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // height of sticking navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="relative bg-neutral-950 text-neutral-200 min-h-screen font-sans selection:bg-pink-500 selection:text-white antialiased overflow-x-hidden">
      
      {/* Dynamic Background Grid Pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.12),rgba(255,255,255,0))] pointer-events-none z-0" />

      {/* Persistent Stick Navbar */}
      <Navbar onNavigate={scrollToSection} />

      {/* Main Single-Scroll Body sections */}
      <main className="relative z-10">
        <Hero onStartToday={() => scrollToSection("contact")} />
        
        <About />
        
        <WhyChooseUs />
        
        <ServicesGrid />
        
        <Membership />
        
        <TransformationShowcase />
        
        <Testimonials />
        
        <Gallery />
        
        <OnlineClasses />
        
        <FAQ />
        
        <Contact />
      </main>

      {/* Footer block */}
      <Footer onNavigate={scrollToSection} />

      {/* PERSISTENT FLOATING TRIGGERS ACTION PORTAL */}
      <AnimatePresence>
        {showFloatTriggers && (
          <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center space-y-3">
            
            {/* Scroll back to top bubble */}
            <motion.button
              id="float-to-top"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="p-3 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 shadow-2xl transition-all cursor-pointer group"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>

            {/* Float CALL trigger for rapid queries */}
            <motion.a
              id="float-call-link"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              href={BUSINESS_INFO.callUrl}
              className="p-4 rounded-full bg-neutral-900 border border-neutral-800 text-pink-500 hover:text-pink-400 shadow-2xl transition-all flex items-center justify-center hover:scale-110"
              title="Call Gym Manager"
            >
              <Phone className="w-5.5 h-5.5" />
            </motion.a>

            {/* Floating green WhatsApp shake bubble */}
            <motion.a
              id="float-whatsapp-link"
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-2xl shadow-green-500/20 hover:shadow-green-500/40 transition-all flex items-center justify-center hover:scale-110 relative before:content-[''] before:absolute before:inset-0 before:rounded-full before:bg-green-500 before:opacity-30 before:animate-ping hover:before:opacity-0"
              title="WhatsApp Us"
            >
              <MessageCircle className="w-5.5 h-5.5 fill-current" />
            </motion.a>

          </div>
        )}
      </AnimatePresence>

      {/* Small float on Bottom-Left for mobile quick dial */}
      <div className="fixed bottom-6 left-6 z-40 sm:hidden">
        <a
          id="mobile-dialer-trigger"
          href={BUSINESS_INFO.callUrl}
          className="flex items-center space-x-2 bg-pink-600 hover:bg-pink-700 text-white px-4 py-3 rounded-full shadow-2xl text-xs font-extrabold uppercase tracking-wider"
        >
          <Phone className="w-4 h-4 text-white" />
          <span>Call Desk</span>
        </a>
      </div>

    </div>
  );
}
