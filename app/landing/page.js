"use client";
import React from 'react'
import { motion } from "framer-motion";


export default function page() {
  return (
    <div>
       <motion.div
      className="rounded-l-2xl bg-[rgba(0, 0, 0, 0.808)] h-[100px] sm:h-[120px] md:h-[150px] lg:h-[200px] 
                 text-3xl sm:text-6xl md:text-6xl lg:text-8xl 
                 font-bold uppercase text-neutral-200 flex 
                 pl-6 sm:pl-12 md:pl-16 lg:pl-24 
                 pt-2 sm:pt-3 md:pt-3 lg:pt-4"
      initial={{ x: "100vw", opacity: 0 }}       // start off-screen to the right
      animate={{ x: 0, opacity: 1 }}             // slide into place
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div>Satori<span className='h-2 w-[30px] bg-neutral-200'></span></div>
    </motion.div>

        <motion.div 
        className='bg-neutral-400 h-[100px] sm:h-[120px] md:h-[150px] lg:h-[200px]
        rounded-r-2xl 
                   text-3xl sm:text-6xl md:text-6xl lg:text-8xl 
                   uppercase flex justify-end font-bold mb-4 
                   pr-6 sm:pr-12 md:pr-16 lg:pr-24 
                   pt-2 sm:pt-3 md:pt-3 lg:pt-4'
        initial={{ x: "-100vw", opacity: 0 }} 
        animate={{ x: 0, opacity: 1 }}             // slide into place
        transition={{ duration: 0.6, ease: "easeOut" }}
        >  
            <p className='text-[#836953]'>
              By <span className="border-b-2 border-gray-800">Koba</span>
            </p>  
        </motion.div>
          <motion.div
        className="flex justify-center mt-12 sm:mt-12 lg:mt-12"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 0.8, 
          delay: 0.7,
          ease: "easeOut" 
        }}
      >
        <button className="group relative px-8 sm:px-12 py-3 sm:py-4 
                          text-white text-lg sm:text-xl lg:text-2xl 
                          font-medium uppercase tracking-wider
                          bg-white/10 backdrop-blur-md
                          border border-white/20
                          rounded-full
                          shadow-[0_0_30px_rgba(255,255,255,0.1)]
                          hover:shadow-[0_0_50px_rgba(255,255,255,0.3)]
                          hover:bg-white/15
                          hover:cursor-pointer
                          transition-all duration-300
                          overflow-hidden">
          {/* Glow effect */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[white/0] via-white/20 to-white/0 
                          opacity-0 group-hover:opacity-100 
                          blur-xl transition-opacity duration-500"></span>
          
          {/* Text */}
          <span className="relative z-10 text-[#836953]">Karibu</span>
          
          {/* Animated border glow */}
          <span className="absolute inset-0 rounded-full 
                          animate-pulse
                          shadow-[inset_0_0_20px_rgba(255,255,255,0.2)]"></span>
        </button>
      </motion.div>
    </div>
  )
}