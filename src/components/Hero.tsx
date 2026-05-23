import { motion } from "motion/react";
import { MessageSquare, ArrowRight, Shield, Award, Sparkles, TrendingUp, Calendar } from "lucide-react";
import { BUSINESS_INFO } from "../data";

interface HeroProps {
  onStartToday: () => void;
}

export default function Hero({ onStartToday }: HeroProps) {
  const displayBullets = [
    { text: "Women Exclusive Environment", icon: Shield, color: "text-rose-400 bg-rose-500/10" },
    { text: "Certified Female Coaches", icon: Award, color: "text-violet-400 bg-violet-500/10" },
    { text: "Personalized Progression", icon: TrendingUp, color: "text-pink-400 bg-pink-500/10" },
    { text: "Flexible Workouts Split", icon: Calendar, color: "text-emerald-400 bg-emerald-500/10" },
    { text: "Hybrid Online Framework", icon: Sparkles, color: "text-amber-400 bg-amber-500/10" }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 md:pb-24 overflow-hidden flex items-center bg-neutral-950"
    >
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[30%] h-[40%] bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_100%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left" id="hero-content">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/25 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-pink-400 mb-6 w-fit"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse" />
              <span>Vadodara's Premier Female Studio</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6"
            >
              Transform Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-pink-400 to-purple-500 drop-shadow-[0_2px_10px_rgba(236,72,153,0.15)]">
                Fitness Journey
              </span> <br />
              With Absolute Confidence
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-neutral-400 text-lg sm:text-xl leading-relaxed max-w-xl mb-8 font-sans font-light"
            >
              {BUSINESS_INFO.tagline} Join Vadodara's trusted women-only fitness community where strength, health, and lifelong beauty come together.
            </motion.p>

            {/* ACTION CTA BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10"
              id="hero-cta-buttons"
            >
              <button
                id="hero-start"
                onClick={onStartToday}
                className="group flex items-center justify-center space-x-2 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold transition-all duration-300 shadow-xl shadow-pink-500/20 hover:shadow-pink-500/35 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Start Today</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a
                id="hero-whatsapp"
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-full bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-pink-400 hover:text-pink-300 font-bold transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>WhatsApp Us</span>
              </a>
            </motion.div>

            {/* Highlights Lists */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" id="hero-highlights">
              {displayBullets.map((b, idx) => {
                const IconComp = b.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                    className="flex items-center space-x-3.5 text-neutral-300 text-sm font-medium py-1"
                  >
                    <div className={`p-1.5 rounded-lg ${b.color}`}>
                      <IconComp className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span>{b.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Image/Media Column */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end" id="hero-media">
            
            {/* Ambient Purple Grid Behind Image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-pink-500/5 rounded-full blur-[80px]" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[420px] aspect-[4/5] rounded-[2.5rem] p-3 bg-gradient-to-tr from-pink-500/20 to-purple-600/10 border border-white/10 shadow-3xl overflow-hidden group"
            >
              {/* Actual Image */}
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80 z-10" />
                <img
                  src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop"
                  alt="Fitjiyo Elite Female Fitness Trainer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid Floating Label */}
                <div className="absolute bottom-6 left-6 right-6 z-20 bg-neutral-950/75 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <h5 className="font-display text-white font-bold text-sm">Certified Coaching</h5>
                    <p className="text-zinc-400 text-xs">Transform physical stance securely</p>
                  </div>
                  <div className="bg-pink-500 p-2.5 rounded-full shadow-lg shadow-pink-500/20">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Mini Floating Cards for Luxe details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -top-4 -left-4 sm:top-10 sm:-left-12 bg-neutral-900/90 backdrop-blur-md border border-pink-500/20 p-4 rounded-2xl shadow-2xl flex items-center space-x-3.5 z-20 pointer-events-none"
            >
              <div className="bg-gradient-to-tr from-pink-500 to-rose-400 p-2 rounded-xl text-white">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-black text-white text-base block tracking-tight">100% SECURE</span>
                <span className="text-pink-400/90 text-xs font-semibold uppercase tracking-wider block">Female Oasis</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-4 -right-2 sm:bottom-12 sm:-right-8 bg-neutral-900/90 backdrop-blur-md border border-purple-500/20 p-4 rounded-2xl shadow-2xl flex items-center space-x-3 z-20 pointer-events-none"
            >
              <div className="bg-gradient-to-tr from-purple-500 to-pink-500 p-2 rounded-xl text-white">
                <span className="font-mono text-sm font-bold">4.9★</span>
              </div>
              <div>
                <span className="font-display font-extrabold text-white text-sm block">Top Gym Vadodara</span>
                <span className="text-zinc-400 text-xs block">Karelibagh's Favorite</span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
