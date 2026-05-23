import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MapPin, MessageSquare, Clock, Send, CheckCircle, AlertCircle, Heart } from "lucide-react";
import { BUSINESS_INFO } from "../data";

export default function Contact() {
  // Form fields state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Weight Loss Programs");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errMessage, setErrMessage] = useState("");

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrMessage("");
    
    // Basic verification check
    if (!name.trim()) {
      setErrMessage("Please enter your name");
      return;
    }
    
    if (!phone.trim() || phone.length < 8) {
      setErrMessage("Please enter a valid phone number");
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable api delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Clear inputs
      setName("");
      setPhone("");
      setMessage("");
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-neutral-950 relative overflow-hidden">
      {/* Decorative Radial Backdrop */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-pink-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-10 left-[10%] w-[350px] h-[350px] bg-purple-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20" id="contact-header">
          <span className="text-pink-500 text-sm font-extrabold uppercase tracking-widest block mb-4">
            Connect With Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-5">
            Start Your Fitness Legacy Today
          </h2>
          <p className="text-neutral-400 font-light leading-relaxed">
            Ready to claim your peak physical state and meet amazing sisters? Fill in our booking desk form below or reach out instantly over phone or WhatsApp.
          </p>
        </div>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-split-layout">
          
          {/* Left Column: Form + Contact Info (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8" id="contact-credentials">
            
            {/* Contact Details Card Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="details-cards">
              <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 flex items-start space-x-4">
                <div className="p-3 bg-pink-500/10 text-pink-500 rounded-xl">
                  <Phone className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <span className="text-neutral-500 text-[11px] font-bold tracking-wider uppercase block mb-1">Call Booking Desk</span>
                  <a href={BUSINESS_INFO.callUrl} className="text-white text-sm font-bold block hover:text-pink-400 transition-colors">
                    {BUSINESS_INFO.phone}
                  </a>
                  <span className="text-zinc-500 text-[10px] block mt-0.5">Click to talk now</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 flex items-start space-x-4">
                <div className="p-3 bg-pink-500/10 text-pink-500 rounded-xl">
                  <MessageSquare className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <span className="text-neutral-500 text-[11px] font-bold tracking-wider uppercase block mb-1">Direct WhatsApp</span>
                  <a href={BUSINESS_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="text-white text-sm font-bold block hover:text-pink-400 transition-colors">
                    {BUSINESS_INFO.whatsapp}
                  </a>
                  <span className="text-zinc-500 text-[10px] block mt-0.5">Instant online guidance</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 flex items-start space-x-4 sm:col-span-2">
                <div className="p-3 bg-pink-500/10 text-pink-500 rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-neutral-500 text-[11px] font-bold tracking-wider uppercase block mb-1">Our Studio Address</span>
                  <p className="text-white text-sm font-medium leading-relaxed font-sans">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Form Block */}
            <div className="bg-neutral-900/50 backdrop-blur-md rounded-3xl border border-neutral-800 p-6 sm:p-8" id="int-booking-form">
              <div className="flex items-center space-x-2 mb-6" id="form-tagline">
                <Heart className="w-4 h-4 text-pink-500 fill-current animate-pulse shrink-0" />
                <span className="text-white font-display font-semibold text-sm sm:text-base uppercase tracking-wider">
                  Request Trial / Consultation Slot
                </span>
              </div>

              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="booking-form"
                    onSubmit={handleFormSubmit}
                    className="space-y-5"
                    id="form-element"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="form-name" className="text-neutral-400 text-xs font-semibold uppercase tracking-wider block mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="form-name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Shalini Patel"
                          className="w-full bg-neutral-950/80 border border-neutral-800 focus:border-pink-500/60 text-white rounded-xl py-3 px-4 text-sm font-medium outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="form-phone" className="text-neutral-400 text-xs font-semibold uppercase tracking-wider block mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="form-phone"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +91 99988 81204"
                          className="w-full bg-neutral-950/80 border border-neutral-800 focus:border-pink-500/60 text-white rounded-xl py-3 px-4 text-sm font-medium outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="form-service" className="text-neutral-400 text-xs font-semibold uppercase tracking-wider block mb-2">
                        Program of Interest
                      </label>
                      <select
                        id="form-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full bg-neutral-950/80 border border-neutral-800 focus:border-pink-500/60 text-white rounded-xl py-3 px-4 text-sm font-medium outline-none transition-all cursor-pointer"
                      >
                        <option value="Weight Loss Programs">Weight Loss Programs</option>
                        <option value="Personal Training (1-on-1)">Personal Training (1-on-1)</option>
                        <option value="Functional Training">Functional Training</option>
                        <option value="Strength Training">Strength Training</option>
                        <option value="Zumba Classes">Zumba Classes</option>
                        <option value="Yoga Sessions">Yoga Sessions</option>
                        <option value="Online Fitness Coaching">Online Fitness Coaching</option>
                        <option value="Nutrition Guidance Plan">Nutrition Guidance Plan</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="form-msg" className="text-neutral-400 text-xs font-semibold uppercase tracking-wider block mb-2">
                        Message / Health Questions (Optional)
                      </label>
                      <textarea
                        id="form-msg"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share any details, goals, or concerns..."
                        className="w-full bg-neutral-950/80 border border-neutral-800 focus:border-pink-500/60 text-white rounded-xl py-3 px-4 text-sm font-medium outline-none transition-all resize-none"
                      />
                    </div>

                    {/* Error Box */}
                    {errMessage && (
                      <div className="flex items-center space-x-2 text-rose-400 text-xs bg-rose-500/10 border border-rose-500/25 p-3 rounded-xl animate-fade-in" id="form-error">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errMessage}</span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2.5 py-4 rounded-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white transition-all disabled:opacity-50 select-none cursor-pointer shadow-lg shadow-pink-500/10"
                    >
                      <span>{isSubmitting ? "Locking in slot..." : "Send Request Call"}</span>
                      {!isSubmitting && <Send className="w-4 h-4" />}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6 px-4 flex flex-col items-center justify-center"
                    id="success-trigger"
                  >
                    <div className="bg-gradient-to-tr from-pink-500 to-rose-400 p-4 rounded-full text-white mb-4 animate-bounce">
                      <CheckCircle className="w-8 h-8 stroke-[2.5]" />
                    </div>
                    <h3 className="text-xl font-display font-black text-white mb-2">
                      Trial Request Confirmed!
                    </h3>
                    <p className="text-neutral-400 text-xs sm:text-sm max-w-sm leading-relaxed mb-6 font-light">
                      Thanks for reaching out, sister! Our Karelibagh desk managers will review your select program slots and contact you at your phone number shortly.
                    </p>
                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="text-pink-400 hover:text-pink-300 text-xs font-bold underline transition-colors cursor-pointer"
                    >
                      Submit another query
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Google Maps Embed Frame + Hours (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8" id="map-visual-section">
            
            {/* Hours card */}
            <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800" id="hours-card">
              <div className="flex items-center space-x-2.5 mb-4 border-b border-neutral-800/60 pb-3">
                <Clock className="w-5 h-5 text-pink-500" />
                <h4 className="font-display font-extrabold text-white text-sm sm:text-base uppercase tracking-wider">
                  Gym Working Batches
                </h4>
              </div>
              
              <div className="space-y-3.5" id="business-hours-detail">
                {BUSINESS_INFO.hours.map((h, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="text-neutral-400 font-medium">{h.days}</span>
                    <span className="text-white font-mono text-xs sm:text-sm font-semibold">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Map Box */}
            <div className="relative flex-grow rounded-3xl overflow-hidden border border-neutral-800 aspect-[4/3] lg:aspect-auto min-h-[300px] bg-neutral-950 group" id="map-container">
              <div className="absolute top-4 left-4 z-10 bg-neutral-950/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5 text-[10px] font-bold text-white uppercase tracking-wider">
                Karelibagh, Vadodara Location
              </div>
              <iframe
                title="Google Maps Location for Fitjiyo Fitness"
                src={BUSINESS_INFO.mapEmbedUrl}
                className="w-full h-full filter invert contrast-110 saturate-100 border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
