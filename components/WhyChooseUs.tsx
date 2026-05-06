"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  ShieldCheckIcon,
  BoltIcon,
  CodeBracketIcon,
  ClockIcon,
  CurrencyDollarIcon,
  SparklesIcon,
  UserGroupIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";

const features = [
  {
    icon: ShieldCheckIcon,
    title: "Trusted Quality",
    desc: "Every job backed by warranty & guarantee",
    longDesc: "100% satisfaction guaranteed with comprehensive after-service support",
    color: "#C9A84C",
    stats: "500+ Projects",
  },
  {
    icon: BoltIcon,
    title: "Fast Response",
    desc: "Quick turnaround on calls & messages",
    longDesc: "Average response time under 2 hours for all inquiries",
    color: "#FFD700",
    stats: "< 2hr Response",
  },
  {
    icon: CodeBracketIcon,
    title: "Modern Stack",
    desc: "Next.js, React, AI — latest and greatest",
    longDesc: "Cutting-edge technologies for future-proof solutions",
    color: "#C9A84C",
    stats: "100% Modern",
  },
  {
    icon: ClockIcon,
    title: "On-Time Delivery",
    desc: "Deadlines met, no excuses",
    longDesc: "98% project completion before or on deadline",
    color: "#FFD700",
    stats: "98% On-Time",
  },
  {
    icon: CurrencyDollarIcon,
    title: "Fair Pricing",
    desc: "Transparent rates, zero hidden costs",
    longDesc: "Competitive pricing with detailed breakdowns",
    color: "#C9A84C",
    stats: "Best Value",
  },
  {
    icon: SparklesIcon,
    title: "Premium Finish",
    desc: "Detail-obsessed work in both worlds",
    longDesc: "Meticulous attention to every project detail",
    color: "#FFD700",
    stats: "Premium Quality",
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-gradient-to-b from-[#0A0A0A] to-[#0C0C0C] py-20 sm:py-28 lg:py-32">
      {/* Enhanced Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.08),_transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(255,215,0,0.05),_transparent_60%)]" />
        
        {/* Animated gradient orbs */}
        <motion.div
          className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#C9A84C]/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-[#FFD700]/5 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Subtle grid pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
        <div className="absolute h-full w-full bg-[linear-gradient(to_right,#C9A84C80_1px,transparent_1px),linear-gradient(to_bottom,#C9A84C80_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header with enhanced styling */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-16 lg:mb-20"
        >
          {/* Animated badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, type: "spring" }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD700] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFD700]" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A84C]">
              Why Choose Us
            </span>
          </motion.div>

          {/* Main Title */}
          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl font-black uppercase tracking-tighter text-[#F5F5F5] sm:text-5xl lg:text-6xl">
            The Competitive{" "}
            <span className="relative inline-block">
              <span className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/20 to-[#FFD700]/20 blur-xl" />
              <span className="relative bg-gradient-to-r from-[#FFD700] to-[#C9A84C] bg-clip-text text-transparent">
                Advantage
              </span>
            </span>
          </h2>

          {/* Decorative line */}
          <motion.div
            className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-6 max-w-2xl text-base text-gray-400 sm:text-lg"
          >
            What sets us apart from the competition and makes us your ideal partner
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="group relative cursor-pointer"
              >
                <div className="relative h-full overflow-hidden rounded-2xl border border-[#C9A84C]/20 bg-gradient-to-br from-[#111111] to-[#0a0a0a] p-6 transition-all duration-500 hover:border-[#FFD700]/50 hover:shadow-2xl hover:shadow-[#C9A84C]/10 sm:p-7">
                  {/* Animated background gradient */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    initial={false}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  />

                  {/* Glowing orb effect */}
                  <motion.div
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C9A84C]/10 blur-2xl"
                    animate={{
                      scale: hoveredIndex === index ? 1.2 : 0.8,
                      opacity: hoveredIndex === index ? 0.6 : 0.3,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Icon Section */}
                  <div className="relative mb-5">
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#C9A84C]/20 to-[#FFD700]/20 blur-xl transition-opacity duration-300 group-hover:opacity-100" />
                    <motion.div
                      className="relative inline-flex h-14 w-14 items-center justify-center rounded-xl border border-[#C9A84C]/40 bg-[#C9A84C]/10 text-[#FFD700] transition-all duration-300 group-hover:scale-110 group-hover:border-[#FFD700] group-hover:bg-[#C9A84C]/20 sm:h-16 sm:w-16"
                      animate={{
                        rotate: hoveredIndex === index ? [0, -5, 5, 0] : 0,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <h3 className="font-[family-name:var(--font-orbitron)] text-lg font-bold uppercase tracking-wider text-[#FFD700] transition-colors duration-300 group-hover:text-[#FFD700]/90 sm:text-xl">
                      {feature.title}
                    </h3>
                    
                    {/* Stats Badge */}
                    <div className="mt-2 inline-block rounded-full border border-[#C9A84C]/30 bg-black/40 px-2 py-0.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C9A84C]">
                        {feature.stats}
                      </span>
                    </div>

                    <p className="mt-3 font-[family-name:var(--font-rajdhani)] text-sm text-[#A0A0A0] transition-colors duration-300 sm:text-base">
                      {feature.desc}
                    </p>

                    {/* Extended description on hover */}
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: hoveredIndex === index ? "auto" : 0,
                        opacity: hoveredIndex === index ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 border-t border-[#C9A84C]/20 pt-3 text-xs text-gray-500">
                        {feature.longDesc}
                      </p>
                    </motion.div>

                    {/* Decorative line */}
                    <motion.div
                      className="mt-4 h-[1px] w-0 bg-gradient-to-r from-[#C9A84C] to-transparent transition-all duration-500 group-hover:w-full"
                      initial={{ width: 0 }}
                      animate={{ width: hoveredIndex === index ? "100%" : 0 }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 rounded-2xl border border-[#C9A84C]/20 bg-gradient-to-r from-[#C9A84C]/5 to-transparent p-6 sm:mt-20 sm:p-8"
        >
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#C9A84C]">
                Trusted By
              </p>
              <p className="text-2xl font-bold text-[#FFD700] sm:text-3xl">
                500+ Happy Clients
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {["⭐⭐⭐⭐⭐", "⭐⭐⭐⭐⭐", "⭐⭐⭐⭐⭐"].map((stars, i) => (
                <div key={i} className="text-center">
                  <div className="text-lg">{stars}</div>
                  <p className="text-xs text-gray-500">Verified Review</p>
                </div>
              ))}
            </div>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#C9A84C] px-6 py-2 font-semibold uppercase tracking-wider text-[#FFD700] transition-all duration-300 hover:bg-[#C9A84C]/10 hover:shadow-lg"
            >
              <span>Get Started</span>
              <span className="text-lg">→</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}