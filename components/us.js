import Image from 'next/image'
import React from 'react'

export default function About() {
  return (
    <div className='bg-zinc-800 w-full relative overflow-hidden'>
      {/* Subtle gradient overlay */}
      <div className='absolute inset-0 bg-gradient-to-b from-zinc-800 via-zinc-800/95 to-zinc-800 pointer-events-none'></div>
      
      <div className='relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28'>
        <div className='space-y-8 sm:space-y-10 lg:space-y-12'>
          {/* Decorative element */}
          <div className='flex justify-center'>
            <div className='w-16 h-0.5 bg-gradient-to-r from-transparent via-white/30 to-transparent'></div>
          </div>
          
          {/* Main content with skewed images */}
          <div className='grid lg:grid-cols-[1fr_2fr_1fr] gap-8 items-center'>
            {/* Left skewed image */}
            <div className='hidden lg:block'>
              <div className='relative h-80 w-full transform -rotate-6 hover:rotate-0 transition-transform duration-500'>
                <div className='absolute inset-0 bg-white/5 rounded-lg overflow-hidden shadow-2xl'>
                  <Image
                    src='/onec.jpeg'
                    fill
                    className='object-cover'
                    alt='Satori Design 1'
                  />
                </div>
              </div>
            </div>

            {/* Center text content */}
            <div className='space-y-6 sm:space-y-8'>
              <p className="text-white/80 text-base sm:text-lg lg:text-xl leading-relaxed tracking-wide text-center font-light">
                Here at <span className='text-[#a0522d] font-medium'>Satori</span>, we create beautiful, hand crafted wear for both the traditional and modern individual.
              </p>
              
              <p className="text-white/70 text-base sm:text-lg lg:text-xl leading-relaxed tracking-wide text-center font-light">
                Crafted by passion and dedication, our pieces are designed to elevate your everyday style while honoring timeless traditions.
              </p>
              
              <p className="text-white/90 text-lg sm:text-xl lg:text-2xl leading-relaxed tracking-wide text-center font-normal mt-8 sm:mt-10">
                We don&apos;t just create clothes, we bring <span className='italic text-[#a0522d]'>authenticity</span> to life.
              </p>
            </div>

            {/* Right skewed image */}
            <div className='hidden lg:block'>
              <div className='relative h-80 w-full transform rotate-6 hover:rotate-0 transition-transform duration-500'>
                <div className='absolute inset-0 bg-white/5 rounded-lg overflow-hidden shadow-2xl'>
                  <Image
                    src='/sat3.jpeg'
                    fill
                    className='object-cover'
                    alt='Satori Design 2'
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet side-by-side images */}
          <div className='lg:hidden grid grid-cols-2 gap-4 px-4'>
            {/* First image - skewed left */}
            <div className='relative h-56 w-full transform -rotate-3 hover:rotate-0 transition-transform duration-500'>
              <div className='absolute inset-0 bg-white/5 rounded-lg overflow-hidden shadow-2xl'>
                <Image
                  src='/onec.jpeg'
                  fill
                  className='object-cover'
                  alt='Satori Design 1'
                />
              </div>
            </div>

            {/* Second image - skewed right */}
            <div className='relative h-56 w-full transform rotate-3 hover:rotate-0 transition-transform duration-500'>
              <div className='absolute inset-0 bg-white/5 rounded-lg overflow-hidden shadow-2xl'>
                <Image
                  src='/twoc.jpeg'
                  fill
                  className='object-cover'
                  alt='Satori Design 2'
                />
              </div>
            </div>
          </div>
          
          {/* Bottom decorative element */}
          <div className='flex justify-center pt-4'>
            <div className='w-16 h-0.5 bg-gradient-to-r from-transparent via-white/30 to-transparent'></div>
          </div>
        </div>
      </div>
    </div>
  )
}