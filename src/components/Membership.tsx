import { useState } from "react";
import { motion } from "motion/react";
import { Check, MessageSquare, Info } from "lucide-react";
import { MEMBERSHIP_PLANS, BUSINESS_INFO } from "../data";

export default function Membership() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "quarterly" | "annual">("monthly");

  // Multipliers for pricing visual
  const getPlanPrice = (basePrice: string, planId: string) => {
    const rawNum = parseInt(basePrice);
    if (billingCycle === "monthly") {
      return `₹${rawNum}`;
    }
    if (billingCycle === "quarterly") {
      // 10% discount on 3-month cycle
      const discounted = Math.round((rawNum * 3) * 0.9);
      return `₹${discounted}`;
    }
    // 20% discount on annual cycle
    const discounted = Math.round((rawNum * 12) * 0.8);
    return `₹${discounted}`;
  };

  const getSlogan = () => {
    if (billingCycle === "monthly") return "Standard monthly access. No long term contracts.";
    if (billingCycle === "quarterly") return "Save 10% with our quarterly package. Recommended!";
    return "Ultra Savings! Save 20% on full-year transformation commitment.";
  };

  return (
    <section id="membership" className="py-20 md:py-28 bg-neutral-950 relative overflow-hidden">
      {/* Decorative Radial Backdrop */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16" id="membership-header">
          <span className="text-pink-500 text-sm font-extrabold uppercase tracking-widest block mb-4">
            Invest In Yourself
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-5">
            Transparent Pricing Plans
          </h2>
          <p className="text-neutral-400 font-light leading-relaxed">
            Choose a level of fitness support that aligns perfectly with your goals, calendar schedule, and budget. No hidden fees.
          </p>
        </div>

        {/* Billing Cycle Switch */}
        <div className="flex flex-col items-center justify-center mb-16" id="billing-selector">
          <div className="bg-neutral-900 border border-neutral-800 p-1.5 rounded-2xl flex items-center space-x-1.5 mb-4">
            <button
              id="cycle-monthly"
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-500/10"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              1 Month
            </button>
            <button
              id="cycle-quarterly"
              onClick={() => setBillingCycle("quarterly")}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                billingCycle === "quarterly"
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-500/10"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              3 Months <span className="text-[10px] text-pink-300 ml-1 font-bold">-10%</span>
            </button>
            <button
              id="cycle-annual"
              onClick={() => setBillingCycle("annual")}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                billingCycle === "annual"
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-500/10"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              12 Months <span className="text-[10px] text-pink-300 ml-1 font-bold">-20%</span>
            </button>
          </div>
          <p className="text-pink-400/90 text-xs sm:text-sm italic font-light flex items-center gap-1.5 min-h-[20px]">
            <Info className="w-4 h-4 text-pink-500 shrink-0" />
            {getSlogan()}
          </p>
        </div>

        {/* Plan Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch" id="plans-grid">
          {MEMBERSHIP_PLANS.map((plan) => {
            const formattedPrice = getPlanPrice(plan.price, plan.id);
            const planMsg = `Hi Fitjiyo Fitness, I would like to join on the "${plan.name}" plan on a ${billingCycle} cycle. Please reserve my slot and guide me on joining.`;
            const planWaLink = `https://wa.me/919998881204?text=${encodeURIComponent(planMsg)}`;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col justify-between rounded-3xl p-8 border ${
                  plan.isPopular
                    ? "border-pink-500 bg-neutral-900 shadow-2xl shadow-pink-500/5 ring-1 ring-pink-500/20 scale-102 z-10"
                    : "border-neutral-800 bg-neutral-950 hover:border-pink-500/40 hover:-translate-y-1 transition-all duration-300"
                }`}
              >
                {/* Popularity Badge */}
                {plan.isPopular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-[11px] font-extrabold tracking-widest uppercase py-1 px-4 rounded-full shadow-lg shadow-pink-500/20">
                    Elite Personal Training Highlighted
                  </span>
                )}

                <div>
                  {/* Plan Name */}
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="font-display text-xl font-extrabold text-white">
                      {plan.name}
                    </h3>
                    {plan.isPopular && (
                      <span className="text-[10px] text-pink-400 font-bold tracking-widest uppercase bg-pink-500/15 py-1 px-2.5 rounded-lg border border-pink-500/30">
                        Top Value
                      </span>
                    )}
                  </div>

                  {/* Pricing Display */}
                  <div className="mb-8 p-6 rounded-2xl bg-neutral-950 border border-neutral-900 flex items-baseline">
                    <span className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
                      {formattedPrice}
                    </span>
                    <span className="text-neutral-500 text-sm font-normal ml-2">
                      / {billingCycle === "monthly" ? "month" : billingCycle === "quarterly" ? "3 mos" : "year"}
                    </span>
                  </div>

                  {/* Features List Header */}
                  <span className="text-neutral-400 text-xs font-bold tracking-wider uppercase block mb-4">
                    What's Included:
                  </span>

                  {/* List items */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start text-sm text-neutral-300 font-light">
                        <Check className="w-4 h-4 text-pink-500 shrink-0 mr-3 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing CTA Button */}
                <a
                  href={planWaLink}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center justify-center space-x-2 py-4 rounded-xl text-center w-full font-bold transition-all duration-300 cursor-pointer ${
                    plan.isPopular
                      ? "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-xl shadow-pink-500/10 hover:shadow-pink-500/20"
                      : "bg-neutral-900 hover:bg-neutral-800 text-pink-400 border border-neutral-800"
                  }`}
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>Choose Plan</span>
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Membership Footer Hint */}
        <div className="mt-12 text-center text-xs sm:text-sm text-neutral-500" id="membership-footnote">
          * High student and homemaker flexible transfers permitted. For daily walk-in guest sessions, please consult our Karelibagh desk managers at{" "}
          <a href={`tel:${BUSINESS_INFO.phone}`} className="text-pink-500 hover:underline">
            {BUSINESS_INFO.phone}
          </a>
          .
        </div>
      </div>
    </section>
  );
}
