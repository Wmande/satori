"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Vision() {
  const fadeInUp = {
    initial: { y: 40, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.6 }
  };

  const fadeInLeft = {
    initial: { x: -40, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 0.6 }
  };

  const fadeInRight = {
    initial: { x: 40, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center text-white bg-neutral-800 py-16 px-4">
      <div className="w-full max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12 lg:space-y-16"
        >
          {/* Main Heading */}
          <motion.div variants={fadeInUp} className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold tracking-tight mb-4">
              Our Purpose
            </h1>
            <div className="w-24 h-1 bg-white mx-auto rounded-full" />
          </motion.div>

          {/* Mission Section with Image */}
          <motion.div
            variants={fadeInUp}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-700/50 to-neutral-600/50 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-gradient-to-br from-neutral-900 via-neutral-900/98 to-neutral-800/95 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-white/5 hover:border-white/10 transition-all duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Image */}
                <motion.div
                  variants={fadeInLeft}
                  className="relative h-64 sm:h-80 lg:h-full min-h-[300px] lg:min-h-[400px] bg-neutral-300"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"
                    alt="Mission"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-neutral-900/80 via-neutral-900/40 to-transparent" />
                </motion.div>

                {/* Text */}
                <motion.div
                  variants={fadeInRight}
                  className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center"
                >
                  <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold mb-6 tracking-tight">
                    What&apos;s our aim?
                  </h2>
                  <p className="text-lg sm:text-xl lg:text-2xl text-neutral-200 leading-relaxed">
                    To provide exceptional short-term rental experiences that combine luxury, authentic local culture, and unparalleled hospitality — creating unforgettable moments for travelers from around the world.
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Vision Section with Image */}
          <motion.div
            variants={fadeInUp}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-600/50 to-neutral-700/50 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-gradient-to-br from-neutral-800/95 via-neutral-900/98 to-neutral-900 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-white/5 hover:border-white/10 transition-all duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Text - Appears first on mobile, second on desktop */}
                <motion.div
                  variants={fadeInLeft}
                  className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center order-2 lg:order-1"
                >
                  <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold mb-6 tracking-tight">
                    Our target?
                  </h2>
                  <p className="text-lg sm:text-xl lg:text-2xl text-neutral-200 leading-relaxed">
                    To become the world&apos;s most trusted luxury rental platform, where every property reflects our commitment to excellence, cultural authenticity, and creating transformative travel experiences.
                  </p>
                </motion.div>

                {/* Image */}
                <motion.div
                  variants={fadeInRight}
                  className="relative h-64 sm:h-80 lg:h-full min-h-[300px] lg:min-h-[400px] bg-neutral-300 order-1 lg:order-2"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80"
                    alt="Vision"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-neutral-900/80 via-neutral-900/40 to-transparent" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            variants={fadeInUp}
            className="flex justify-center gap-3 pt-4"
          >
            <div className="w-2 h-2 rounded-full bg-white/40 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-white/60 animate-pulse delay-100" />
            <div className="w-2 h-2 rounded-full bg-white/40 animate-pulse delay-200" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}