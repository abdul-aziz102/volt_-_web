"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { electricServices, techServices } from "@/lib/data";

type Service = { icon: string; title: string; description?: string };

function ServiceCard({
  title,
  subtitle,
  badge,
  services,
  delay,
  gradientFrom,
  gradientTo,
}: {
  title: string;
  subtitle: string;
  badge: string;
  services: Service[];
  delay: number;
  gradientFrom: string;
  gradientTo: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, type: "spring", stiffness: 100 }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col rounded-2xl bg-gradient-to-br from-[#111111] via-[#0c0c0c] to-[#111111] p-0 transition-all duration-500 hover:shadow-2xl"
      style={{
        boxShadow: "0 0 0 1px rgba(201,168,76,0.2)",
      }}
    >
      {/* Animated gradient border */}
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-[#C9A84C]/0 via-[#C9A84C]/50 to-[#C9A84C]/0 opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100" />
      
      {/* Corner accents - more elegant */}
      <div className="absolute left-0 top-0 h-12 w-12 rounded-tl-2xl border-l-2 border-t-2 border-[#C9A84C]/50 transition-all duration-300 group-hover:border-[#FFD700] group-hover:shadow-lg" />
      <div className="absolute right-0 top-0 h-12 w-12 rounded-tr-2xl border-r-2 border-t-2 border-[#C9A84C]/50 transition-all duration-300 group-hover:border-[#FFD700] group-hover:shadow-lg" />
      <div className="absolute bottom-0 left-0 h-12 w-12 rounded-bl-2xl border-b-2 border-l-2 border-[#C9A84C]/50 transition-all duration-300 group-hover:border-[#FFD700] group-hover:shadow-lg" />
      <div className="absolute bottom-0 right-0 h-12 w-12 rounded-br-2xl border-b-2 border-r-2 border-[#C9A84C]/50 transition-all duration-300 group-hover:border-[#FFD700] group-hover:shadow-lg" />

      {/* Content Container */}
      <div className="relative z-10 p-6 sm:p-8 lg:p-10">
        {/* Header Section */}
        <div className="mb-8 flex items-start gap-4 sm:items-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#C9A84C]/20 to-[#FFD700]/20 blur-xl" />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-[#C9A84C]/60 bg-[#C9A84C]/10 text-3xl text-[#FFD700] transition-all duration-300 group-hover:scale-110 group-hover:border-[#FFD700] group-hover:bg-[#C9A84C]/20 sm:h-16 sm:w-16 sm:text-4xl">
              {badge}
            </div>
          </div>
          <div className="flex-1">
            <h3 className="font-[family-name:var(--font-orbitron)] text-xl font-bold uppercase tracking-wider text-[#FFD700] transition-colors duration-300 group-hover:text-[#FFD700]/90 sm:text-2xl">
              {title}
            </h3>
            <p className="mt-1 font-[family-name:var(--font-rajdhani)] text-xs font-semibold uppercase tracking-[0.3em] text-[#A0A0A0] sm:text-sm">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Stats Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/30 bg-black/40 px-3 py-1 backdrop-blur-sm">
          <span className="text-xs text-[#C9A84C]">✦</span>
          <span className="text-xs font-medium uppercase tracking-wider text-gray-300">
            {services.length}+ Specialized Services
          </span>
        </div>

        {/* Services List */}
        <ul className="flex flex-col gap-3">
          {services.map((service, index) => (
            <motion.li
              key={service.title}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: delay + 0.1 + index * 0.05 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group/item relative cursor-pointer overflow-hidden rounded-xl border border-transparent bg-gradient-to-r from-black/40 to-transparent transition-all duration-300 hover:border-[#C9A84C]/40 hover:bg-[#C9A84C]/[0.08]"
            >
              <div className="relative flex items-center gap-4 px-4 py-3 sm:px-5 sm:py-4">
                {/* Animated background glow */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/0 via-[#C9A84C]/5 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: hoveredIndex === index ? "100%" : "-100%" }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Icon with animation */}
                <motion.span
                  className="relative text-2xl sm:text-3xl"
                  animate={{ 
                    scale: hoveredIndex === index ? 1.2 : 1,
                    rotate: hoveredIndex === index ? 5 : 0
                  }}
                  transition={{ duration: 0.2 }}
                  style={{ filter: "drop-shadow(0 0 6px rgba(255,215,0,0.4))" }}
                >
                  {service.icon}
                </motion.span>
                
                {/* Title */}
                <span className="flex-1 font-[family-name:var(--font-rajdhani)] text-sm font-semibold text-[#F5F5F5] transition-colors duration-300 group-hover/item:text-[#FFD700] sm:text-base">
                  {service.title}
                </span>
                
                {/* Arrow indicator on hover */}
                <motion.span
                  className="text-[#C9A84C] opacity-0 transition-opacity duration-300 group-hover/item:opacity-100"
                  initial={{ x: -10 }}
                  animate={{ x: hoveredIndex === index ? 0 : -10 }}
                >
                  →
                </motion.span>
              </div>
            </motion.li>
          ))}
        </ul>

        {/* CTA Link */}
        <motion.div
          className="mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.5 }}
        >
          <a
            href={`/services#${title.toLowerCase().replace(/\s/g, "-")}`}
            className="group/link inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#C9A84C] transition-all duration-300 hover:text-[#FFD700]"
          >
            <span>Learn More</span>
            <motion.span
              className="inline-block"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
            >
              →
            </motion.span>
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#0A0A0A] py-20 sm:py-28 lg:py-32">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,168,76,0.1),_transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(201,168,76,0.05),_transparent_70%)]" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A84C]/5 blur-3xl" />
      </div>

      {/* Animated grid pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute h-full w-full bg-[linear-gradient(to_right,#C9A84C20_1px,transparent_1px),linear-gradient(to_bottom,#C9A84C20_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-16 lg:mb-20"
        >
          {/* Small badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 px-4 py-1.5 backdrop-blur-sm">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A84C]">
              Our Expertise
            </span>
          </div>
          
          {/* Main Title */}
          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl font-black uppercase tracking-tighter text-[#F5F5F5] sm:text-5xl lg:text-6xl">
            Professional{" "}
            <span className="relative inline-block">
              <span className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/20 to-[#FFD700]/20 blur-xl" />
              <span className="relative bg-gradient-to-r from-[#FFD700] to-[#C9A84C] bg-clip-text text-transparent">
                Services
              </span>
            </span>
          </h2>
          
          {/* Underline */}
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
            Comprehensive solutions tailored to your needs, from electrical repairs to cutting-edge tech development
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
          <ServiceCard
            title="AZ Electronic"
            subtitle="Electric Services"
            badge="⚡"
            services={electricServices}
            delay={0.1}
            gradientFrom="#C9A84C"
            gradientTo="#FFD700"
          />
          <ServiceCard
            title="AZ Tech"
            subtitle="Tech & Web Services"
            badge="</>"
            services={techServices}
            delay={0.2}
            gradientFrom="#FFD700"
            gradientTo="#C9A84C"
          />
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 text-center sm:mt-20 lg:mt-24"
        >
          <div className="rounded-2xl border border-[#C9A84C]/20 bg-gradient-to-r from-[#C9A84C]/5 to-transparent p-6 sm:p-8">
            <p className="mb-4 text-lg font-semibold text-[#FFD700] sm:text-xl">
              Need a custom solution?
            </p>
            <p className="mb-6 text-sm text-gray-400 sm:text-base">
              Get in touch with us for personalized service packages
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#C9A84C] to-[#FFD700] px-6 py-3 font-bold uppercase tracking-wider text-black transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#C9A84C]/30 sm:px-8 sm:py-4"
            >
              <span>Contact Us Today</span>
              <span className="text-lg">→</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}