"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';

export default function Karusel() {
  const items = [
    { flag: 'SA', image: '/chikaraLevel.jpeg', price: 'ksh1000.00', name: 'Chikara Level', description: 'Hand-crafted traditional wear with modern elegance' },
    { flag: 'TO', image: '/chikara12.jpeg', price: 'ksh7000.00', name: 'Chikara 12', description: 'Luxurious fabric meets contemporary design' },
    { flag: 'RI', image: '/chikara1.jpeg', price: 'ksh1100.00', name: 'Chikara 1', description: 'Timeless style for everyday authenticity' },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, items.length]);

  const handleFlagClick = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const handleCardClick = (index) => {
    if (index !== currentIndex) {
      setCurrentIndex(index);
      setIsAutoPlaying(false);
      setTimeout(() => setIsAutoPlaying(true), 5000);
    }
  };

  const handleSelectClick = (item) => {
    setSelectedItem(item);
    setIsAutoPlaying(false);
  };

  const closeModal = () => {
    setSelectedItem(null);
    setIsAutoPlaying(true);
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row items-center justify-between min-h-screen w-full px-4 sm:px-8 lg:px-16 py-8 lg:py-16 overflow-hidden gap-8 lg:gap-4 xl:gap-8">
        {/* Title Section */}
        <div className='text-4xl sm:text-5xl lg:text-6xl xl:text-7xl uppercase flex-shrink-0 text-neutral-200 font-bold text-center lg:text-left mb-4 lg:mb-0 lg:w-auto'>
          Featured<br />
          <span className='text-[#a0522d]'>Wear</span>
        </div>

        {/* Image Card Carousel */}
        <div className="relative w-full max-w-[600px] lg:max-w-[700px] h-[350px] sm:h-[400px] flex items-center justify-center flex-shrink-0">
          <AnimatePresence mode="sync">
            {items.map((item, index) => {
              const isActive = index === currentIndex;
              const isLeft = index === (currentIndex - 1 + items.length) % items.length;
              const isRight = index === (currentIndex + 1) % items.length;
              
              if (!isActive && !isLeft && !isRight) return null;

              const cardOffset = {
                mobile: 180,
                desktop: 224
              };

              return (
                <motion.div
                  key={index}
                  className={`absolute w-[180px] sm:w-[200px] md:w-[240px] h-[230px] sm:h-[250px] md:h-[300px] bg-white/70 rounded-xl p-3 sm:p-4 shadow-xl flex flex-col items-center justify-between
                    ${isActive ? 'cursor-default' : 'cursor-pointer hover:scale-95'}
                  `}
                  style={{
                    zIndex: isActive ? 20 : 10,
                  }}
                  initial={{ 
                    opacity: 0,
                    scale: 0.8,
                    x: isLeft ? -cardOffset.desktop : isRight ? cardOffset.desktop : 0
                  }}
                  animate={{ 
                    opacity: isActive ? 1 : 0.4,
                    scale: isActive ? 1 : 0.85,
                    x: isLeft ? -cardOffset.desktop : isRight ? cardOffset.desktop : 0,
                    rotateY: isLeft ? 15 : isRight ? -15 : 0,
                  }}
                  exit={{ 
                    opacity: 0,
                    scale: 0.8,
                  }}
                  transition={{ 
                    duration: 0.5,
                    ease: "easeInOut"
                  }}
                  onClick={() => handleCardClick(index)}
                  whileHover={!isActive ? {
                    scale: 0.88,
                    opacity: 0.6,
                    transition: { duration: 0.2 }
                  } : {}}
                >
                  <div className="relative w-full h-full flex-1 mb-2 overflow-hidden rounded">
                    <Image
                      src={item.image}
                      alt={`Product ${item.flag}`}
                      fill
                      className="object-contain"
                      priority={isActive}
                      sizes="(max-width: 640px) 180px, (max-width: 768px) 200px, 240px"
                    />
                  </div>
                  
                  <div className="w-full text-center mb-2">
                    <p className="text-sm sm:text-base font-bold text-gray-800">{item.price}</p>
                  </div>
                  
                  <motion.button 
                    className="w-full bg-[#664c28] text-white py-1.5 sm:py-2 rounded-md text-sm sm:text-base uppercase"
                    whileHover={isActive ? { scale: 1.02, backgroundColor: '#8b4513' } : {}}
                    whileTap={isActive ? { scale: 0.98 } : {}}
                    disabled={!isActive}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isActive) handleSelectClick(item);
                    }}
                    style={{
                      opacity: isActive ? 1 : 0.6,
                      cursor: isActive ? 'pointer' : 'not-allowed'
                    }}
                  >
                    Select
                  </motion.button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Vertical Flag Carousel */}
        <div className='flex items-center gap-x-4 sm:gap-x-6 lg:gap-x-8 xl:gap-x-12 flex-shrink-0'>
          <div className="w-fit h-[220px] sm:h-[250px] md:h-[300px] overflow-hidden relative">
            <motion.div
              className="flex flex-col"
              animate={{ y: -currentIndex * (isMobile ? 73.33 : 100) }}
              transition={{ 
                duration: 0.5,
                ease: "easeInOut"
              }}
            >
              {items.concat(items).map((item, index) => (
                <motion.div
                  key={index}
                  className={`h-[66px] sm:h-[80px] md:h-[100px] flex items-center justify-center text-white/80 text-xl sm:text-2xl md:text-3xl lg:text-4xl cursor-pointer select-none font-bold
                    ${(index % items.length) === currentIndex ? 'scale-110' : 'scale-100'}
                  `}
                  onClick={() => handleFlagClick(index % items.length)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 1.05 }}
                  animate={{
                    filter: (index % items.length) === currentIndex ? 'brightness(1)' : 'brightness(0.5)',
                    transition: { duration: 0.3 }
                  }}
                >
                  {item.flag}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-all duration-200 hover:scale-110"
              >
                <X className="w-6 h-6 text-gray-800" />
              </button>

              <div className="flex flex-col md:flex-row overflow-y-auto max-h-[90vh]">
                {/* Image Section */}
                <div className="relative w-full md:w-1/2 h-[300px] md:h-[600px] bg-zinc-100 flex-shrink-0">
                  <Image
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Details Section */}
                <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                        {selectedItem.name}
                      </h2>
                      <p className="text-[#8b4513] text-2xl sm:text-3xl font-bold mb-6">
                        {selectedItem.price}
                      </p>
                    </motion.div>

                    <motion.div
                      className="border-t border-gray-200 pt-6 mb-6"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-3 font-semibold">
                        Description
                      </h3>
                      <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                        {selectedItem.description}
                      </p>
                    </motion.div>

                    <motion.div
                      className="space-y-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      {/* <div className="flex items-center justify-between py-3 border-b border-gray-200">
                        <span className="text-gray-600">Category</span>
                        <span className="font-semibold text-gray-900">{selectedItem.flag}</span>
                      </div>
                      <div className="flex items-center justify-between py-3 border-b border-gray-200">
                        <span className="text-gray-600">Availability</span>
                        <span className="font-semibold text-emerald-700">In Stock</span>
                      </div> */}
                    </motion.div>
                  </div>

                  <motion.div
                    className="mt-8 space-y-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <button className="cursor-pointer w-full bg-[#664c28] hover:bg-[#8b4513] text-white py-4 rounded-lg text-base sm:text-lg font-semibold uppercase tracking-wide transition-all duration-300 shadow-lg hover:shadow-xl">
                      Call to Order
                    </button>
                    {/* <button className="w-full bg-white hover:bg-gray-50 text-gray-900 py-4 rounded-lg text-base sm:text-lg font-semibold uppercase tracking-wide border-2 border-gray-300 transition-all duration-300">
                      View Details
                    </button> */}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}