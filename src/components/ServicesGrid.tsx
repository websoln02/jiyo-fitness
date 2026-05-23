import { motion } from "motion/react";
import { Flame, UserCheck, Activity, Dumbbell, Music, Sparkles, Tv, Apple, MessageCircle } from "lucide-react";
import { SERVICES, BUSINESS_INFO } from "../data";

const iconMap: Record<string, any> = {
  Flame,
  UserCheck,
  Activity,
  Dumbbell,
  Music,
  Sparkles,
  Tv,
  Apple
};

export default function ServicesGrid() {
  return (
    <section id="services" className="py-20 md:py-28 bg-neutral-900 relative overflow-hidden">
      {/* Decorative Blur and Accent Elements */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-purple-500/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[300px] h-[300px] bg-pink-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20" id="services-header">
          <span className="text-pink-500 text-sm font-extrabold uppercase tracking-widest block mb-4">
            Curated For Women's Goals
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-5">
            Our Elite Fitness Services
          </h2>
          <p className="text-neutral-400 font-light leading-relaxed">
            From structured barbell strength training to fun dance calorie-burns and personalized remote consulting, we cover every angle of your beauty and wellness.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="services-cards-grid">
          {SERVICES.map((srv, idx) => {
            const ServiceIcon = iconMap[srv.iconName] || Flame;
            
            // Build service-specific WhatsApp message
            const waMsg = `Hi Fitjiyo Fitness, I am writing to ask about your "${srv.title}" programs in Karelibagh. Please guide me further.`;
            const waLink = `https://wa.me/919998881204?text=${encodeURIComponent(waMsg)}`;
            
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative flex flex-col justify-between bg-neutral-950/65 border border-neutral-800/80 hover:border-pink-500/30 rounded-3xl p-6 hover:bg-neutral-950 transition-all duration-300"
              >
                <div>
                  {/* Top Header inside Card */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="bg-pink-500/10 text-pink-500 p-3.5 rounded-2xl group-hover:bg-gradient-to-tr group-hover:from-pink-500 group-hover:to-purple-600 group-hover:text-white transition-all duration-300">
                      <ServiceIcon className="w-5.5 h-5.5 stroke-[2]" />
                    </div>
                    
                    {/* Tiny structural aesthetic dot */}
                    <span className="w-2 h-2 rounded-full bg-neutral-800 group-hover:bg-pink-500 transition-colors" />
                  </div>

                  <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-pink-400 transition-colors">
                    {srv.title}
                  </h3>
                  
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light mb-6">
                    {srv.description}
                  </p>
                </div>

                {/* Card CTA Link */}
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-2 text-xs font-semibold text-neutral-400 group-hover:text-pink-400 transition-colors w-fit pt-2"
                >
                  <MessageCircle className="w-4 h-4 text-green-500 fill-current" />
                  <span>Inquire Program</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
