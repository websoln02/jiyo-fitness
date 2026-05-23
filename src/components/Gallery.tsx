import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, ChevronLeft, ChevronRight, Image } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryCategory, GalleryItem } from "../types";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "All">("All");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const categories: (GalleryCategory | "All")[] = [
    "All",
    "Gym Interior",
    "Workout Sessions",
    "Group Classes",
    "Zumba",
    "Training Area",
    "Member Transformations"
  ];

  // Filter items
  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeCategory === "All") return true;
    return item.category === activeCategory;
  });

  const handleOpenLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const handleCloseLightbox = () => {
    setSelectedImageIndex(null);
  };

  const handlePrev = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) => {
      if (prev === null) return 0;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  };

  const handleNext = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) => {
      if (prev === null) return 0;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-neutral-900 relative overflow-hidden">
      {/* Decorative Blur and Accent Elements */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-pink-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16" id="gallery-header">
          <span className="text-pink-500 text-sm font-extrabold uppercase tracking-widest block mb-4">
            Visual Experience
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-5">
            Our Elite Studio Gallery
          </h2>
          <p className="text-neutral-400 font-light leading-relaxed">
            Take a visual tour through our state-of-the-art weights zone, group zumba sessions, clean interior spaces, and joyful physical moments.
          </p>
        </div>

        {/* Categories Tab Pill Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="gallery-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedImageIndex(null); // Reset index on filter update
              }}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/15"
                  : "bg-neutral-950 hover:bg-neutral-800 text-neutral-400 border border-neutral-800/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-grid-display">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer overflow-hidden rounded-3xl aspect-[4/3] bg-neutral-950 border border-neutral-800/60 shadow-lg"
                onClick={() => handleOpenLightbox(index)}
              >
                {/* actual image tag */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Glassmorphic Hover Overlay */}
                <div className="absolute inset-0 bg-neutral-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 select-none">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-pink-400 text-[10px] font-black tracking-widest uppercase block mb-1">
                        {item.category}
                      </span>
                      <h4 className="text-white font-display font-bold text-sm">
                        {item.title}
                      </h4>
                    </div>
                    
                    <div className="bg-white/15 backdrop-blur-md p-3 rounded-xl border border-white/10 text-white group-hover:scale-110 transition-transform duration-300">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal Box */}
        <AnimatePresence>
          {selectedImageIndex !== null && (
            <motion.div
              id="gallery-lightbox-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-neutral-950/95 backdrop-blur-md flex flex-col justify-center items-center px-4"
              onClick={handleCloseLightbox}
            >
              {/* Close Button top edge */}
              <button
                id="lightbox-close"
                onClick={handleCloseLightbox}
                className="absolute top-6 right-6 p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Lightbox Inner Interactive Layout block */}
              <div
                className="relative max-w-4xl w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 shadow-2xl"
                onClick={(e) => e.stopPropagation()} // Stop closing click inside content body
              >
                <img
                  src={filteredItems[selectedImageIndex].imageUrl}
                  alt={filteredItems[selectedImageIndex].title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Title Overlay Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent p-6 select-none flex items-center justify-between">
                  <div>
                    <span className="text-pink-400 text-xs font-black tracking-widest uppercase block mb-1">
                      {filteredItems[selectedImageIndex].category}
                    </span>
                    <h3 className="text-white font-display text-lg sm:text-xl font-bold">
                      {filteredItems[selectedImageIndex].title}
                    </h3>
                  </div>
                  <span className="text-neutral-500 text-xs font-mono">
                    {selectedImageIndex + 1} / {filteredItems.length}
                  </span>
                </div>
              </div>

              {/* Slider Controls Panel */}
              <div className="flex items-center space-x-6 mt-6 select-none">
                <button
                  id="lightbox-prev"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className="p-3.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-neutral-400 text-xs font-semibold">Slide Navigation</span>
                <button
                  id="lightbox-next"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className="p-3.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
