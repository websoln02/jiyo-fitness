import { motion } from "motion/react";
import { ShieldCheck, Award, Sliders, Clock, Heart, TrendingUp } from "lucide-react";
import { BENEFITS } from "../data";

// Type-safe Icon mapper representing benefits
const iconMap: Record<string, any> = {
  ShieldCheck,
  Award,
  Sliders,
  Clock,
  Heart,
  TrendingUp
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 md:py-28 bg-neutral-950 relative overflow-hidden">
      {/* Glow Overlay */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-[20%] w-[400px] h-[400px] bg-pink-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20" id="why-choose-header">
          <span className="text-pink-500 text-sm font-extrabold uppercase tracking-widest block mb-4">
            Uncompromising Excellence
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-5">
            Why Hundreds of Vadodara Women Choose Us
          </h2>
          <p className="text-neutral-400 font-light leading-relaxed">
            We provide more than just free weights. We supply a boutique environment, top coaching tools, and bespoke progression systems designed specifically for you.
          </p>
        </div>

        {/* Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" id="benefits-grid">
          {BENEFITS.map((benefit, idx) => {
            const IconComponent = iconMap[benefit.iconName] || ShieldCheck;
            
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-3xl p-8 bg-neutral-900/55 border border-neutral-800/80 hover:border-pink-500/40 hover:bg-neutral-900 transition-all duration-300"
              >
                {/* Background Card Hover Accent */}
                <div className="absolute inset-0 bg-radial-gradient from-pink-500/2 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="flex flex-col h-full" id={`benefit-${benefit.id}`}>
                  {/* Icon Block */}
                  <div className="bg-gradient-to-tr from-pink-500/10 to-purple-500/10 border border-pink-500/15 text-pink-500 p-4 rounded-2xl w-fit mb-6 group-hover:scale-105 group-hover:from-pink-500 group-hover:to-pink-600 group-hover:text-white transition-all duration-300 shadow-md">
                    <IconComponent className="w-6 h-6 stroke-[2]" />
                  </div>

                  {/* Benefit Title */}
                  <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-pink-400 transition-colors">
                    {benefit.title}
                  </h3>

                  {/* Benefit Description */}
                  <p className="text-neutral-400 text-sm leading-relaxed font-light mt-auto">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
