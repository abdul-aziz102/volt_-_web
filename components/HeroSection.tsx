"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import CircuitBackground from "./CircuitBackground";
import BusinessCard from "./BusinessCard";

const particles = Array.from({ length: 24 }, (_, i) => i);

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, 300]), {
    stiffness: 100,
    damping: 30,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-[#0A0A0A] via-[#0F0F0F] to-[#0A0A0A] pt-20 pb-12">
      <CircuitBackground />

      {/* Dynamic glowing orb that follows mouse */}
      <motion.div
        className="pointer-events-none absolute h-[500px] w-[500px] rounded-full bg-gradient-to-r from-[#C9A84C]/10 to-[#FFD700]/5 blur-3xl"
        animate={{
          x: mousePosition.x - 250,
          y: mousePosition.y - 250,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
      />

      {/* Enhanced floating particles with better animation */}
      <div className="pointer-events-none absolute inset-0">
        {particles.map((i) => {
          const left = (i * 53) % 100;
          const top = (i * 37) % 100;
          const size = 2 + (i % 5);
          const delay = (i % 8) * 0.5;
          const duration = 15 + (i % 10);
          return (
            <motion.span
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-[#FFD700] to-[#C9A84C]"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                opacity: 0.4 + (i % 6) * 0.1,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, (i % 20) - 10, 0],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: duration,
                delay: delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>

      {/* Enhanced vignette with multiple layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_#0A0A0A_95%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />
      </div>

      <motion.div 
        style={{ y }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12 xl:gap-16">
          {/* TEXT CONTENT */}
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="inline-block rounded-full border border-[#C9A84C]/40 bg-[#C9A84C]/10 px-5 py-2 font-[family-name:var(--font-rajdhani)] text-xs font-bold uppercase tracking-[0.25em] text-[#FFD700] backdrop-blur-sm"
            >
              <span className="inline-block mr-2 text-base">⚡</span>
              Your Trusted Partner
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
              className="mt-6 font-[family-name:var(--font-orbitron)] text-5xl font-black uppercase leading-[1.1] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl"
            >
              <span className="bg-gradient-to-r from-[#FFD700] via-[#C9A84C] to-[#FFD700] bg-clip-text text-transparent">
                Abdul Aziz
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-4 flex flex-wrap items-center justify-center gap-2 font-[family-name:var(--font-orbitron)] text-sm font-bold uppercase tracking-[0.2em] text-[#F5F5F5]/80 sm:text-base lg:justify-start"
            >
              <span>AZ Electronic</span>
              <span className="text-[#C9A84C] text-xl">✦</span>
              <span>AZ Tech</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mx-auto mt-6 max-w-xl text-base italic text-[#A0A0A0] sm:text-lg lg:mx-0"
            >
              “Complete Electrical &amp; Comprehensive Tech Solutions”
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <Link
                href="/services#electrical"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-[#C9A84C] to-[#FFD700] px-8 py-4 font-[family-name:var(--font-orbitron)] text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#C9A84C]/30"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                <span className="relative text-lg">⚡</span>
                <span className="relative">Electrical Services</span>
              </Link>

              <Link
                href="/services#tech"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border-2 border-[#C9A84C] bg-transparent px-8 py-4 font-[family-name:var(--font-orbitron)] text-sm font-bold uppercase tracking-[0.15em] text-[#FFD700] transition-all duration-300 hover:scale-105 hover:bg-[#C9A84C]/10 hover:shadow-2xl hover:shadow-[#C9A84C]/20"
              >
                <span className="absolute inset-0 -translate-y-full bg-gradient-to-t from-[#C9A84C]/5 to-transparent transition-transform duration-500 group-hover:translate-y-0" />
                <span className="relative font-mono text-lg">{"</>"}</span>
                <span className="relative">Tech Services</span>
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-8 flex items-center justify-center gap-4 lg:justify-start"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-[#C9A84C]/30 bg-gradient-to-br from-gray-700 to-gray-800"
                  />
                ))}
              </div>
              <div className="text-xs text-gray-400">
                Trusted by 500+ happy clients
              </div>
            </motion.div>
          </div>

          {/* BUSINESS CARD with enhanced animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.02, rotateY: 5 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow effect behind business card */}
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-[#C9A84C]/20 to-[#FFD700]/20 blur-2xl" />
              <BusinessCard />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="group flex cursor-pointer flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
            Scroll
          </span>
          <div className="relative h-12 w-6 rounded-full border-2 border-[#C9A84C]/40 bg-black/20 backdrop-blur-sm">
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1 h-2 w-2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#FFD700]"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C9A84C]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}