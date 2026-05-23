import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "../data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-neutral-900 relative overflow-hidden">
      {/* Decorative backing glows */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-pink-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="faq-headline">
          <span className="text-pink-500 text-sm font-extrabold uppercase tracking-widest block mb-4">
            Curated Answers
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-5">
            Frequently Asked Questions
          </h2>
          <p className="text-neutral-400 font-light leading-relaxed">
            Have queries regarding our female safety protocols, personal coaching access, batch shifts, or beginner workout routines? We've compiled direct answers for you.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4" id="faq-accordions-container">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-neutral-950 border-pink-500/30 shadow-lg shadow-pink-500/5"
                    : "bg-neutral-950/40 border-neutral-800/80 hover:bg-neutral-950"
                }`}
              >
                {/* Trigger Button */}
                <button
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => handleToggle(idx)}
                  className="flex items-center justify-between w-full p-5 sm:p-6 text-left cursor-pointer select-none group"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-1.5 rounded-lg shrink-0 transition-colors duration-300 ${
                      isOpen ? "bg-pink-500/10 text-pink-400" : "bg-neutral-900 text-neutral-400"
                    }`}>
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className="text-white text-sm sm:text-base font-semibold group-hover:text-pink-400 transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "transform rotate-180 text-pink-500" : ""
                    }`}
                  />
                </button>

                {/* Animated Dropdown Answer body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-content-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 sm:px-6 pt-1 text-neutral-400 text-xs sm:text-sm leading-relaxed border-t border-neutral-900 font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
