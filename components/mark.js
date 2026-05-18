"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Mark() {
 const items = [
    {
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      title: "Modern Studio",
      description: "Sleek contemporary design with minimalist aesthetics."
    },
    {
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      title: "Urban Loft",
      description: "Industrial-chic living with soaring ceilings."
    },
    {
      image: "https://images.unsplash.com/photo-1523217311519-3580fba3c946?w=800&q=80",
      title: "Luxury Penthouse",
      description: "Premium finishes with panoramic city views."
    },
    {
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      title: "Scandinavian Haven",
      description: "Clean lines and warm wooden accents throughout."
    },
     {
      image: "https://images.unsplash.com/photo-1565183938294-e0f9a2e6e0f0?w=800&q=80",
      title: "Boutique Apartment",
      description: "Curated design with artistic cultural elements."
    },
    {
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      title: "Cozy Studio",
      description: "Intimate space perfect for solo travelers and creatives."
    },
    {
      image: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=800&q=80",
      title: "Family Suite",
      description: "Spacious rooms with modern amenities for groups."
    },
    {
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
      title: "Designer Flat",
      description: "Award-winning interior with bespoke furnishings."
    },
    {
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      title: "Downtown Residence",
      description: "Vibrant neighborhood location near dining and culture."
    },
     {
      image: "https://images.unsplash.com/photo-1565183938294-e0f9a2e6e0f0?w=800&q=80",
      title: "Garden Retreat",
      description: "Natural light and outdoor access in serene setting."
    },
    {
      image: "https://images.unsplash.com/photo-1523217311519-3580fba3c946?w=800&q=80",
      title: "Premium Flat",
      description: "High-end appliances and luxury bathroom amenities."
    }
  ];

  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToSlide = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.9
    })
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center text-white bg-neutral-800 py-12 px-4">
      <div className="w-full max-w-4xl lg:max-w-3xl xl:max-w-4xl">
        <div 
          className="relative w-full aspect-[16/10] lg:aspect-[16/9] overflow-hidden rounded-3xl shadow-2xl group" 
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Main Carousel */}
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 },
                scale: { duration: 0.4 }
              }}
              className="absolute inset-0 flex flex-col"
            >
              {/* Image Section */}
              <div className="relative w-full flex-1 bg-neutral-300">
                <Image
                  src={items[current].image}
                  alt={items[current].title}
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                />
                
                {/* Gradient Overlay on Image */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Text Section */}
              <motion.div 
                className="p-6 sm:p-8 lg:p-10 bg-gradient-to-t from-neutral-900 via-neutral-900/98 to-neutral-900/90 backdrop-blur-sm"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <motion.h2 
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 tracking-tight"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  {items[current].title}
                </motion.h2>
                <motion.p 
                  className="text-sm sm:text-base lg:text-lg text-neutral-300 max-w-2xl"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  {items[current].description}
                </motion.p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-4 lg:left-6 -translate-y-1/2 bg-black/40 backdrop-blur-sm p-2 sm:p-3 rounded-full hover:bg-black/70 transition-all duration-300 text-2xl sm:text-3xl w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 flex items-center justify-center hover:scale-110 z-10 opacity-0 group-hover:opacity-100"
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-4 lg:right-6 -translate-y-1/2 bg-black/40 backdrop-blur-sm p-2 sm:p-3 rounded-full hover:bg-black/70 transition-all duration-300 text-2xl sm:text-3xl w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 flex items-center justify-center hover:scale-110 z-10 opacity-0 group-hover:opacity-100"
            aria-label="Next slide"
          >
            ›
          </button>

          {/* Indicator Dots */}
          <div className="absolute bottom-20 sm:bottom-24 lg:bottom-28 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 z-10">
            {items.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 sm:h-2.5 rounded-full transition-all duration-500 ${
                  index === current 
                    ? "bg-white w-8 sm:w-10 lg:w-12 shadow-lg" 
                    : "bg-white/40 hover:bg-white/70 w-2 sm:w-2.5"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Progress Bar */}
          {isAutoPlaying && (
            <motion.div 
              className="absolute bottom-0 left-0 h-1 bg-white/80 z-10"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 4, ease: "linear" }}
              key={current}
            />
          )}
        </div>

        {/* Thumbnail Preview - Scrollable for long lists */}
        <div className="mt-6 sm:mt-8 relative">
          <div className="overflow-x-auto overflow-y-hidden scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent hover:scrollbar-thumb-white/40">
            <div className="flex gap-2 sm:gap-4 pb-2" style={{ minWidth: 'min-content' }}>
              {items.map((item, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`relative flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-lg overflow-hidden transition-all duration-300 ${
                    index === current 
                      ? "ring-2 ring-white scale-105 opacity-100" 
                      : "opacity-50 hover:opacity-80"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="120px"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}