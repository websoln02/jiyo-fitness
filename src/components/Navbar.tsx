import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Heart } from "lucide-react";
import { BUSINESS_INFO } from "../data";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "home" },
    { name: "About", href: "about" },
    { name: "Why Us", href: "why-choose-us" },
    { name: "Services", href: "services" },
    { name: "Membership", href: "membership" },
    { name: "Transformations", href: "transformations" },
    { name: "Gallery", href: "gallery" },
    { name: "Online", href: "online-classes" },
    { name: "FAQ", href: "faq" },
    { name: "Contact", href: "contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 100;
      for (const link of navLinks) {
        const element = document.getElementById(link.href);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(link.href);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-neutral-950/80 backdrop-blur-md border-b border-neutral-900 shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            id="nav-logo"
            onClick={() => handleClick("home")}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="bg-gradient-to-tr from-pink-500 to-purple-600 p-2 rounded-xl shadow-md shadow-pink-500/20 group-hover:scale-105 transition-transform duration-300">
              <Heart className="w-5 h-5 text-white stroke-[2.5]" id="heart-logo" />
            </div>
            <div>
              <span className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white flex items-center gap-1.5 uppercase">
                Fitjiyo <span className="text-pink-500 text-sm font-semibold tracking-widest hidden sm:inline border border-pink-500/30 px-1.5 py-0.5 rounded">FEMALE ONLY</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleClick(link.href)}
                className={`text-sm font-medium tracking-wide transition-colors relative py-1 hover:text-pink-500 cursor-pointer ${
                  activeSection === link.href ? "text-pink-500" : "text-neutral-300"
                }`}
              >
                {link.name}
                {activeSection === link.href && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Call & WhatsApp Action Buttons */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              id="cta-call"
              href={BUSINESS_INFO.callUrl}
              className="flex items-center space-x-2 text-neutral-300 hover:text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
            >
              <Phone className="w-4 h-4 text-pink-500" />
              <span>Call Manager</span>
            </a>
            <button
              id="cta-join-btn"
              onClick={() => handleClick("contact")}
              className="px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-md shadow-pink-500/15 hover:shadow-pink-500/25 cursor-pointer"
            >
              Join Us
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="text-neutral-400 hover:text-white focus:outline-none p-2 rounded-lg bg-neutral-900/50 border border-neutral-800"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-neutral-950 border-b border-neutral-900 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1.5 sm:px-6">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                    activeSection === link.href
                      ? "bg-gradient-to-r from-pink-500/10 to-purple-500/5 text-pink-500 border-l-4 border-pink-500"
                      : "text-neutral-300 hover:bg-neutral-900 hover:text-white"
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 flex flex-col sm:hidden gap-3 px-4">
                <a
                  id="mobile-phone-link"
                  href={BUSINESS_INFO.callUrl}
                  className="flex items-center justify-center space-x-2 text-neutral-300 bg-neutral-900 border border-neutral-800 py-3 rounded-xl text-sm font-semibold"
                >
                  <Phone className="w-4 h-4 text-pink-500" />
                  <span>Call manager</span>
                </a>
                <button
                  id="mobile-join-btn"
                  onClick={() => handleClick("contact")}
                  className="w-full text-center py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-pink-500 to-purple-600"
                >
                  Join Us
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
