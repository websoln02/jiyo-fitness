import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Zap, ArrowRight, Star, Heart } from "lucide-react";
import { TRANSFORMATIONS, STATS } from "../data";

export default function TransformationShowcase() {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section id="transformations" className="py-20 md:py-28 bg-neutral-900 relative overflow-hidden">
      {/* Dynamic glow rings */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute left-0 top-1/4 w-[350px] h-[350px] bg-pink-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="transformations-head">
          <span className="text-pink-500 text-sm font-extrabold uppercase tracking-widest block mb-4">
            Aesthetic Benchmarks
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-5">
            Inspiring Sister Transformations
          </h2>
          <p className="text-neutral-400 font-light leading-relaxed">
            Real physical transformations, real functional stories. We celebrate absolute fitness consistency, mental rejuvenation, and elevated health stats.
          </p>
        </div>

        {/* STATS COUNT GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-20" id="stats-ribbon">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative p-6 sm:p-8 bg-neutral-950/70 backdrop-blur-md rounded-3xl border border-neutral-800 text-center group hover:border-pink-500/30 transition-all duration-300"
            >
              <span className="font-display text-3xl sm:text-5xl font-black bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text block mb-2 sm:mb-3">
                {stat.value}
              </span>
              <span className="text-neutral-400 text-xs sm:text-sm font-medium uppercase tracking-wider block">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Tab Selection Filter */}
        <div className="flex justify-center items-center space-x-2 sm:space-x-4 mb-12" id="tabs-switcher">
          {TRANSFORMATIONS.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(idx)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer ${
                activeTab === idx
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-xl shadow-pink-500/20"
                  : "bg-neutral-950 hover:bg-neutral-800 text-neutral-400 border border-neutral-800/80"
              }`}
            >
              <span className="hidden sm:inline-block mr-1.5 text-pink-400">•</span>
              {t.type} Success
            </button>
          ))}
        </div>

        {/* Interactive Before/After Card Container */}
        <div className="relative min-h-[480px] lg:min-h-[400px]" id="tab-card-wrapper">
          <AnimatePresence mode="wait">
            {TRANSFORMATIONS.map((t, idx) => {
              if (idx !== activeTab) return null;
              
              return (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-neutral-950/75 p-6 sm:p-10 rounded-[2.5rem] border border-neutral-800/80"
                >
                  {/* Left Column Description / Story */}
                  <div className="lg:col-span-7 flex flex-col justify-center text-left" id={`transformation-desc-${t.id}`}>
                    <div className="flex items-center space-x-3 mb-5">
                      <span className="bg-pink-500/10 text-pink-400 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase border border-pink-500/20">
                        {t.type} Success
                      </span>
                      <span className="text-neutral-500 text-xs sm:text-sm">
                        Duration: {t.duration}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-4">
                      {t.name}'s Journey
                    </h3>

                    {/* Quick Metric comparison blocks */}
                    <div className="grid grid-cols-2 gap-4 mb-6" id="before-after-metrics">
                      <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                        <span className="text-neutral-500 text-xs font-semibold uppercase tracking-wider block mb-1">Before Fitjiyo</span>
                        <span className="text-neutral-400 font-mono text-lg font-bold line-through tracking-tight">
                          {t.beforeText}
                        </span>
                      </div>
                      <div className="bg-gradient-to-tr from-pink-500/10 to-purple-600/5 border border-pink-500/20 p-4 rounded-2xl">
                        <span className="text-pink-400 text-xs font-bold uppercase tracking-wider block mb-1">After Progress</span>
                        <span className="text-white font-mono text-lg font-black tracking-tight flex items-center justify-between">
                          <span>{t.afterText}</span>
                          <span className="bg-pink-500 text-white text-[10px] font-extrabold py-0.5 px-1.5 rounded-md uppercase">
                            {t.stat}
                          </span>
                        </span>
                      </div>
                    </div>

                    <p className="text-neutral-300 text-sm sm:text-base italic leading-relaxed font-light mb-6 border-l-3 border-pink-500/70 pl-4 py-1">
                      "{t.story}"
                    </p>

                    <div className="flex items-center space-x-2 mt-2">
                      <Star className="w-5 h-5 text-amber-400 fill-current" />
                      <Star className="w-5 h-5 text-amber-400 fill-current" />
                      <Star className="w-5 h-5 text-amber-400 fill-current" />
                      <Star className="w-5 h-5 text-amber-400 fill-current" />
                      <Star className="w-5 h-5 text-amber-400 fill-current" />
                      <span className="text-neutral-400 text-xs ml-2 font-semibold">Verified Member Story</span>
                    </div>
                  </div>

                  {/* Right Column Image */}
                  <div className="lg:col-span-5 flex justify-center" id={`transformation-image-${t.id}`}>
                    <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-[2rem] p-1.5 bg-gradient-to-tr from-pink-500/25 to-purple-500/15 border border-neutral-800 shadow-xl overflow-hidden group">
                      <div className="w-full h-full rounded-[1.8rem] overflow-hidden relative">
                        <img
                          src={t.imageUrl}
                          alt={t.name}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent pointer-events-none" />
                        
                        {/* Interactive Compare Overlay Tag */}
                        <div className="absolute bottom-5 left-5 bg-neutral-950/80 backdrop-blur border border-white/10 px-4 py-2.5 rounded-xl flex items-center gap-2">
                          <Zap className="w-4 h-4 text-pink-500 fill-current animate-pulse" />
                          <span className="text-white font-display text-xs font-bold uppercase tracking-wider">
                            Progressive Result
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
