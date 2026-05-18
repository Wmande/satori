"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';

// Fallback items shown when no listings exist yet
const FALLBACK_ITEMS = [
  {
    flag: 'NBO',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    price: 'ksh1,200/night',
    name: 'Chikara Loft Suite',
    location: 'Nairobi CBD',
    guests: '2 guests',
    description: 'A bold city stay with warm finishes and thoughtful details for modern travelers.',
    features: ['High-speed wifi', 'Private workspace', 'Premium linens', 'Express check-in']
  },
  {
    flag: 'KRN',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    price: 'ksh950/night',
    name: 'Mali Studio Retreat',
    location: 'Karen',
    guests: '3 guests',
    description: 'Quiet artisan charm with curated accents, perfect for mindful escapes.',
    features: ['Breakfast included', 'Garden access', 'Eco-friendly amenities', '24/7 support']
  },
  {
    flag: 'WLD',
    image: 'https://images.unsplash.com/photo-1523217311519-3580fba3c946?w=800&q=80',
    price: 'ksh1,650/night',
    name: 'Nia Urban Loft',
    location: 'Westlands',
    guests: '4 guests',
    description: 'Open-plan living with bold textures and flexible layouts for group stays.',
    features: ['Large lounge', 'Fast streaming', 'Designer kitchen', 'City view']
  }
];

export default function Karusel({ items }) {
  // Use passed items if available, otherwise fall back to defaults
  const data = items && items.length > 0 ? items : FALLBACK_ITEMS;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Reset index if items change (e.g. new listing added)
  useEffect(() => { setCurrentIndex(0); }, [data.length]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || data.length < 2) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % data.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, data.length]);

  const setActiveIndex = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const openDetails = (item) => {
    setSelectedItem(item);
    setIsAutoPlaying(false);
  };

  const closeDetails = () => {
    setSelectedItem(null);
    setIsAutoPlaying(true);
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row items-center justify-between min-h-screen w-full px-4 sm:px-8 lg:px-2 py-10 lg:py-16 gap-10 lg:gap-6 xl:gap-8">
        <div className="max-w-[400px] text-center lg:text-left">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/80 mb-4">Featured stays</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-tight text-white">
            Curated rentals for every journey.
          </h2>
          <p className="mt-6 text-zinc-300 text-base sm:text-lg leading-8">
            Explore premium short-term stays with refined interiors, flexible booking, and local hospitality designed to make every visit unforgettable.
          </p>
        </div>

        <div className="relative w-full max-w-[340px] h-[420px] sm:h-[460px] lg:h-[520px] flex items-center justify-center">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-500/15 via-transparent to-sky-500/10 blur-3xl" />
          <AnimatePresence mode="sync">
            {data.map((item, index) => {
              const isActive = index === currentIndex;
              const isLeft  = index === (currentIndex - 1 + data.length) % data.length;
              const isRight = index === (currentIndex + 1) % data.length;
              if (!isActive && !isLeft && !isRight) return null;

              const offset = isMobile ? 160 : 220;

              return (
                <motion.div
                  key={item.flag + index}
                  className={`absolute rounded-[1.75rem] bg-white/85 shadow-2xl border border-white/10 overflow-hidden w-[220px] sm:w-[280px] md:w-[280px] h-[360px] sm:h-[410px] md:h-[470px] flex flex-col text-zinc-900
                    ${isActive ? 'cursor-default' : 'cursor-pointer hover:scale-[0.97]'}
                  `}
                  style={{ zIndex: isActive ? 20 : 10 }}
                  initial={{ opacity: 0, scale: 0.82, x: isLeft ? -offset : isRight ? offset : 0 }}
                  animate={{ opacity: isActive ? 1 : 0.4, scale: isActive ? 1 : 0.88, x: isLeft ? -offset : isRight ? offset : 0, rotateY: isLeft ? 12 : isRight ? -12 : 0 }}
                  exit={{ opacity: 0, scale: 0.82 }}
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="relative h-52 sm:h-60 overflow-hidden bg-zinc-200">
                    <Image src={item.image} alt={item.name} fill className="object-cover" priority={isActive} sizes="(max-width: 640px) 100vw, 420px" />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
                    <div className="absolute left-4 bottom-4 rounded-full bg-black/50 px-4 py-2 text-white text-sm uppercase tracking-[0.25em] font-semibold">
                      {item.location}
                    </div>
                  </div>
                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-amber-500 mb-2">Stay</p>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight">{item.name}</h3>
                      <p className="mt-2 text-sm text-zinc-600 leading-6 line-clamp-2">{item.description}</p>
                    </div>
                    <div className="mt-5 flex flex-col gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">Price</p>
                        <p className="mt-0.5 text-xl font-semibold text-zinc-900">{item.price}</p>
                      </div>
                      <button
                        className={`w-full rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition ${isActive ? 'bg-amber-600 text-white hover:bg-amber-500' : 'bg-zinc-200 text-zinc-900 cursor-not-allowed'}`}
                        disabled={!isActive}
                        onClick={(e) => { e.stopPropagation(); if (isActive) openDetails(item); }}
                      >
                        {isActive ? 'Reserve' : 'Preview'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Side ticker */}
        <div className="flex px-4 items-center gap-4 sm:gap-6 lg:gap-8">
          <div className="w-fit h-[240px] sm:h-[280px] overflow-hidden rounded-3xl bg-zinc-900/80 border border-white/10 shadow-2xl">
            <motion.div
              className="flex flex-col"
              animate={{ y: -currentIndex * (isMobile ? 82 : 100) }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              {data.concat(data).map((item, index) => (
                <motion.button
                  key={`${item.flag}-${index}`}
                  onClick={() => setActiveIndex(index % data.length)}
                  className={`h-[68px] sm:h-[82px] md:h-[100px] w-full flex items-center justify-center text-base sm:text-lg md:text-xl text-white/80 font-semibold transition px-4 ${index % data.length === currentIndex ? 'scale-110 text-white' : 'hover:text-white/90'}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {item.flag}
                </motion.button>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeDetails}
          >
            <motion.div
              className="relative w-full max-w-5xl rounded-[2rem] overflow-hidden bg-white shadow-2xl"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 22, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={closeDetails} className="absolute top-5 right-5 z-10 inline-flex items-center justify-center h-11 w-11 rounded-full bg-white shadow-lg text-zinc-900 hover:bg-zinc-100 transition">
                <X className="w-5 h-5" />
              </button>

              <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
                <div className="relative min-h-[320px] md:min-h-[520px] bg-zinc-100">
                  <Image src={selectedItem.image} alt={selectedItem.name} fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 50vw" />
                </div>

                <div className="p-8 sm:p-10 lg:p-12 bg-white">
                  <h3 className="text-3xl sm:text-4xl font-bold text-zinc-950">{selectedItem.name}</h3>
                  <p className="mt-3 text-2xl font-semibold text-amber-600">{selectedItem.price}</p>
                  <p className="mt-4 text-sm uppercase tracking-[0.28em] text-zinc-500">{selectedItem.location} · {selectedItem.guests}</p>
                  <p className="mt-6 text-zinc-700 leading-7">{selectedItem.description}</p>

                  {selectedItem.features?.length > 0 && (
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      {selectedItem.features.map((feature) => (
                        <div key={feature} className="rounded-3xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-700">
                          {feature}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-10 space-y-4">
                    <button className="w-full rounded-3xl bg-amber-600 px-6 py-4 text-base font-semibold uppercase tracking-[0.12em] text-white shadow-xl shadow-amber-500/30 hover:bg-amber-500 transition">
                      Reserve this stay
                    </button>
                    <button onClick={closeDetails} className="w-full rounded-3xl border border-zinc-300 px-6 py-4 text-base font-semibold uppercase tracking-[0.12em] text-zinc-900 bg-white hover:bg-zinc-50 transition">
                      Return to listings
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}