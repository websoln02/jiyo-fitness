import { motion } from "motion/react";
import { Tv, Play, Headphones, CalendarClock, MessageSquare } from "lucide-react";
import { BUSINESS_INFO } from "../data";

export default function OnlineClasses() {
  const onlineBenefits = [
    {
      title: "Interactive Live Streams",
      desc: "Join high-energy live training streams directly from your living room with personal form assistance.",
      icon: Tv,
      color: "text-amber-400 bg-amber-500/10"
    },
    {
      title: "Recorded HD Workouts",
      desc: "Instant access to a library of fat loss loops, yoga flows, and zumba routines on any screen, anytime.",
      icon: Play,
      color: "text-rose-400 bg-rose-500/10"
    },
    {
      title: "24/7 Elite Trainer Support",
      desc: "Continuous instant messaging, form reviews, body stat audits, and macro dietary adjustments on call.",
      icon: Headphones,
      color: "text-violet-400 bg-violet-500/10"
    },
    {
      title: "100% Flexible Scheduling",
      desc: "Adjust workouts around corporate shift cycles, household tasks, or university exam schedules seamlessly.",
      icon: CalendarClock,
      color: "text-emerald-400 bg-emerald-500/10"
    }
  ];

  const onlineMsg = "Hi Fitjiyo Fitness, I read your website and want to ask about your Virtual/Online Coaching programs in Karelibagh. Please guide me.";
  const onlineWaLink = `https://wa.me/919998881204?text=${encodeURIComponent(onlineMsg)}`;

  return (
    <section id="online-classes" className="py-20 md:py-28 bg-neutral-950 relative overflow-hidden">
      {/* Background radial accent glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7" id="online-info">
            <span className="text-pink-500 text-sm font-extrabold uppercase tracking-widest block mb-4">
              Hybrid Training Portal
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-6">
              Train From Anywhere
            </h2>
            <p className="text-neutral-400 font-light text-base leading-relaxed mb-10 max-w-xl">
              Busy schedule, traveling, or working from home in Vadodara? No problem. Connect virtually to our customized online fitness portal and elite female coaching team. Get results wherever you go.
            </p>

            {/* List grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10" id="online-benefits-list">
              {onlineBenefits.map((ob, idx) => {
                const BenefitIcon = ob.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="flex space-x-4"
                  >
                    <div className={`p-3 rounded-2xl h-fit shrink-0 ${ob.color} border border-white/5`}>
                      <BenefitIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-white font-semibold text-sm mb-1.5">{ob.title}</h4>
                      <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed font-light">{ob.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Action WhatsApp anchor link */}
            <a
              id="online-wa-btn"
              href={onlineWaLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold transition-all duration-300 shadow-xl shadow-pink-500/10 hover:shadow-pink-500/20"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              <span>Inquire Online Coaching</span>
            </a>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-5 relative flex justify-center" id="online-visuals">
            {/* Soft pink backlight */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-pink-500/5 rounded-full blur-[70px] pointer-events-none" />

            <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-[2.5rem] p-3 bg-gradient-to-tr from-purple-500/20 to-pink-500/15 border border-white/10 shadow-2xl overflow-hidden group">
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=600&auto=format&fit=crop"
                  alt="Fitjiyo Virtual Workouts"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating pill badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-neutral-950/90 backdrop-blur border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <h5 className="font-display font-bold text-white text-xs">Hybrid Workouts</h5>
                    <p className="text-zinc-500 text-[10px]">Sync with phone, smart tv, or tablet</p>
                  </div>
                  <div className="bg-pink-500 p-2.5 rounded-full text-white animate-bounce">
                    <Tv className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
