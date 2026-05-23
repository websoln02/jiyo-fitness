import { motion } from "motion/react";
import { Check, ShieldCheck, Heart, HeartHandshake } from "lucide-react";
import { BUSINESS_INFO } from "../data";

export default function About() {
  const pillars = [
    {
      title: "Empowering Safe Haven",
      desc: "Designed exclusively for women. Exercise in a peaceful atmosphere with maximum security and absolute comfort.",
      icon: ShieldCheck
    },
    {
      title: "Tailored Physiological Coaching",
      desc: "Our workouts map directly to female muscular frames, metabolic states, and lifestyle goals with expert care.",
      icon: Heart
    },
    {
      title: "Strong Active Community",
      desc: "Connect with like-minded women who celebrate your milestones, lift your spirits, and hold you accountable.",
      icon: HeartHandshake
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-neutral-900 overflow-hidden relative">
      {/* Decorative Radial Backdrop */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-pink-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Media Column */}
          <div className="relative order-2 lg:order-1" id="about-visuals">
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-pink-500/40 rounded-tl-3xl pointer-events-none" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-purple-500/40 rounded-br-3xl pointer-events-none" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 aspect-[4/3] bg-neutral-950"
            >
              <img
                src="https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800&auto=format&fit=crop"
                alt="Fitjiyo supportive female training vibe"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent" />
              
              {/* Overlay Stat Counter inside Image */}
              <div className="absolute bottom-6 left-6 right-6 bg-neutral-950/70 backdrop-blur-md p-5 rounded-2xl border border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-pink-500 text-xs font-bold tracking-widest uppercase block mb-1">Our Location</span>
                  <span className="text-white text-sm font-semibold text-wrap truncate block">Karelibagh, Vadodara</span>
                </div>
                <div className="h-10 w-px bg-neutral-800" />
                <div>
                  <span className="text-purple-400 text-xs font-bold tracking-widest uppercase block mb-1">Coaching</span>
                  <span className="text-white text-sm font-semibold block">Certified Elite</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Text Content Column */}
          <div className="order-1 lg:order-2" id="about-content">
            <span className="text-pink-500 text-sm font-extrabold uppercase tracking-widest block mb-4">
              Get to Know Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-6">
              About Fitjiyo Fitness
            </h2>
            
            <p className="text-neutral-300 text-base leading-relaxed mb-6 font-light">
              Fitjiyo Fitness is Vadodara's premier, dedicated women-only fitness oasis located in the heart of Karelibagh. Our ultimate mission is to guide women into becoming healthier, stronger, more energetic, and wonderfully confident through expert structured coaching, custom lifestyle nutrition, and an unconditionally supportive fitness community.
            </p>
            
            <p className="text-neutral-400 text-base leading-relaxed mb-8 font-light">
              Whether your direct objective is fat loss transformation, deep strength toning, cardiovascular recovery, or peaceful mindfulness, our caring professional trainers stand ready to guide you at every single milestone.
            </p>

            {/* Pillar Cards */}
            <div className="space-y-4" id="about-pillars">
              {pillars.map((pil, idx) => {
                const PilIcon = pil.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex gap-4 p-4 rounded-2xl bg-neutral-950/40 border border-neutral-800/60 hover:border-pink-500/20 hover:bg-neutral-950/60 transition-all duration-300"
                  >
                    <div className="p-2.5 h-fit rounded-xl bg-pink-500/10 text-pink-400">
                      <PilIcon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="font-display text-white font-semibold text-sm mb-1">{pil.title}</h4>
                      <p className="text-neutral-400 text-xs leading-relaxed font-light">{pil.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
