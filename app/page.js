"use client";
import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Landing from './landing/page';
import Karusel from '../components/karusel';
import Us from '../components/us';
import Mark from '@/components/mark';
import Image from 'next/image';
import Link from 'next/link';
import Vision from '@/components/vision';

export default function Page() {
  const karuselRef = useRef(null);
  const [showNav, setShowNav] = useState(false);
  
  // Track when Karusel enters the viewport
  const { scrollYProgress } = useScroll({
    target: karuselRef,
    offset: ["start bottom", "start top"]
  });
  
  // Landing scrolls up as Karusel becomes visible
  const landingY = useTransform(scrollYProgress, [0, 0.3, 1], [0, 0, -1000]);
  
  // Check if Karusel is at the top of viewport
  useEffect(() => {
    const handleScroll = () => {
      if (karuselRef.current) {
        const rect = karuselRef.current.getBoundingClientRect();
        // Show nav when Karusel reaches top of viewport
        setShowNav(rect.top <= 0);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className='relative'>
      {/* Navigation Bar */}
      <AnimatePresence>
        {showNav && (
          <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className='fixed top-0 left-0 right-0 z-50 bg-zinc-900/95 backdrop-blur-md shadow-lg'
          >
            <div className='max-w-7xl flex justify-center items-center px-4 sm:px-6 lg:px-8'>
              <div className='flex items-center justify-between h-16'>
                {/* Logo/Brand */}
                <Link href='/' className='rounded-full flex justify-center items-center'>
                  <Image
                  src='/kobalogo.png'
                  height={80}
                  width={80}
                  alt='Satori'
                  className='object-contain h-16 w-auto rounded-full'
                  />
                </Link>
                
                {/* Navigation Links */}
                {/* <div className='hidden md:flex items-center space-x-8'>
                  <a href='#afterland' className='text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium'>
                    Collection
                  </a>
                  <a href='#about' className='text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium'>
                    About
                  </a>
                  <a href='#products' className='text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium'>
                    Products
                  </a>
                  <button className='bg-white text-zinc-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/90 transition-colors duration-200'>
                    Shop Now
                  </button>
                </div> */}
                
                {/* Mobile Menu Button */}
                {/* <button className='md:hidden text-white p-2'>
                  <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
                  </svg>
                </button> */}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      
      {/* Spacer to give Landing full visibility initially */}
      <div className='h-fit'></div>
      
      {/* Sticky Landing that waits then scrolls */}
      <motion.div 
        style={{ y: landingY }}
        className='sticky top-0 z-10 py-8'
      >
        <Landing/>
      </motion.div>
      
      {/* Karusel that scrolls up normally - Responsive spacing */}
      <div id='afterland' className='afterland relative bg-zinc-800 z-20 mt-[40vh] sm:mt-[45vh] md:mt-[50vh] lg:mt-[55vh]'>
        <div ref={karuselRef} className=''>
          <Karusel/>
        </div>

        <div id='about' className=''>
          <Us/>
        </div>
        
        <div className='h-24'/>
        
        <div id='products' className=''>
          <Mark/>
        </div>
        
        <div className='h-8'/>
        <div id='vision' className=''>
          <Vision/>
        </div>
      </div>
    </div>
  )
}