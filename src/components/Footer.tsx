import { Heart, Phone, MapPin, MessageSquare, Instagram, Facebook, Youtube } from "lucide-react";
import { BUSINESS_INFO } from "../data";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const quickLinks = [
    { name: "Home", href: "home" },
    { name: "About Fitjiyo", href: "about" },
    { name: "Why Us", href: "why-choose-us" },
    { name: "Services", href: "services" },
    { name: "Membership Tier", href: "membership" },
    { name: "Before & After", href: "transformations" },
    { name: "Gallery Interior", href: "gallery" },
    { name: "Online Portal", href: "online-classes" },
    { name: "FAQ", href: "faq" },
    { name: "Contact Direct", href: "contact" }
  ];

  return (
    <footer id="app-footer" className="bg-neutral-950 border-t border-neutral-900 pt-16 pb-12 relative overflow-hidden">
      
      {/* Structural columns container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo & Description Column (5 cols) */}
          <div className="md:col-span-4" id="footer-branding">
            <div className="flex items-center space-x-2.5 mb-5 cursor-pointer" onClick={() => onNavigate("home")}>
              <div className="bg-gradient-to-tr from-pink-500 to-purple-600 p-1.5 rounded-xl">
                <Heart className="w-4.5 h-4.5 text-white fill-current" />
              </div>
              <span className="font-display text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                Fitjiyo Fitness
              </span>
            </div>
            
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
              Vadodara's premium female-exclusive fitness retreat. Empowering women through tailored coaching patterns, custom-balanced lifestyle diets, and a supportive family atmosphere in Karelibagh.
            </p>

            {/* Social Icons row */}
            <div className="flex items-center space-x-3" id="social-handles-container">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-pink-400 hover:border-pink-500/30 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-red-400 hover:border-red-500/30 transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column (3 cols) */}
          <div className="md:col-span-4" id="footer-navigation">
            <h4 className="text-white font-display font-extrabold text-sm uppercase tracking-wider mb-5">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {quickLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => onNavigate(link.href)}
                  className="text-neutral-400 hover:text-pink-400 text-xs sm:text-sm text-left transition-colors font-light py-0.5"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Contact details summary Column (4 cols) */}
          <div className="md:col-span-4" id="footer-details">
            <h4 className="text-white font-display font-extrabold text-sm uppercase tracking-wider mb-5">
              Contact Information
            </h4>
            
            <ul className="space-y-4" id="footer-details-list">
              <li className="flex items-start space-x-3 text-xs sm:text-sm text-neutral-400 leading-normal font-light">
                <MapPin className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              
              <li className="flex items-center space-x-3 text-xs sm:text-sm text-neutral-400 font-light">
                <Phone className="w-4 h-4 text-pink-500 shrink-0" />
                <a href={BUSINESS_INFO.callUrl} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </li>

              <li className="flex items-center space-x-3 text-xs sm:text-sm text-neutral-400 font-light">
                <MessageSquare className="w-4 h-4 text-pink-500 shrink-0" />
                <a href={BUSINESS_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  {BUSINESS_INFO.whatsapp}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower copyright row */}
        <div className="mt-12 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500" id="copyright-bar">
          <div>
            Copyright © 2026 <span className="text-neutral-400 font-medium">Fitjiyo Fitness</span>. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-6">
            <span>Special Female Sanctuary Oasis</span>
            <span className="text-neutral-600">|</span>
            <span>Karelibagh, Vadodara, Gujarat</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
