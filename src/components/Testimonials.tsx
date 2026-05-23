import { motion } from "motion/react";
import { Star, Quote, UserRound } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-neutral-950 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-pink-500/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20" id="testimonials-header">
          <span className="text-pink-500 text-sm font-extrabold uppercase tracking-widest block mb-4">
            Voice Of Our Sisters
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-5">
            What Our Members Say About Us
          </h2>
          <p className="text-neutral-400 font-light leading-relaxed">
            Read heartwarming experiences from ladies in Karelibagh, Vadodara, expressing how our exclusive fitness sanctuary changed their lifestyle parameters.
          </p>
        </div>

        {/* Testimonials Grid representation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-cards-grid">
          {TESTIMONIALS.map((test, idx) => {
            return (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative bg-neutral-900/60 border border-neutral-800/80 hover:border-pink-500/20 rounded-3xl p-8 flex flex-col justify-between hover:bg-neutral-900 transition-all duration-300 group"
              >
                {/* Quote Icon inside background card */}
                <div className="absolute top-6 right-8 text-neutral-800 group-hover:text-pink-500/10 transition-colors pointer-events-none">
                  <Quote className="w-10 h-10 transform scale-x-[-1]" />
                </div>

                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1 mb-5" id={`rating-${test.id}`}>
                    {Array.from({ length: test.stars }).map((_, sIdx) => (
                      <Star key={sIdx} className="w-4 h-4 text-amber-400 fill-current" />
                    ))}
                  </div>

                  {/* Review Text block */}
                  <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light mb-6 min-h-[96px]">
                    "{test.text}"
                  </p>
                </div>

                {/* Profile detail bottom column */}
                <div className="flex items-center space-x-4 border-t border-neutral-800/60 pt-5 mt-auto">
                  <div className="bg-gradient-to-tr from-pink-500/20 to-purple-600/20 border border-pink-500/15 text-pink-500 p-2.5 rounded-full shadow-inner">
                    <UserRound className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm tracking-tight">
                      {test.name}
                    </h4>
                    <p className="text-neutral-500 text-[11px] leading-tight font-medium mt-0.5">
                      {test.role}
                    </p>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Google business rating highlight banner */}
        <div className="mt-16 text-center" id="testimonials-f-info">
          <p className="text-neutral-500 text-xs sm:text-sm">
            Proudly maintaining a rating of <span className="text-white font-bold text-sm">4.9 out of 5 stars</span> based on verified client listings on Google Maps.
          </p>
        </div>

      </div>
    </section>
  );
}
