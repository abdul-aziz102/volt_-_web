"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { contactInfo } from "@/lib/data";
import { PhoneIcon, EnvelopeIcon, ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";

export default function CtaBanner() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-gradient-to-b from-[#0A0A0A] to-[#070707] py-16 sm:py-20 lg:py-24">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.08),_transparent_70%)]" />
        
        {/* Animated background orbs */}
        <motion.div
          className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#C9A84C]/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#FFD700]/5 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, type: "spring", stiffness: 100 }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          className="relative overflow-hidden rounded-3xl border border-[#C9A84C]/40 bg-gradient-to-br from-[#111111] via-[#0a0a0a] to-[#111111] p-8 text-center shadow-2xl transition-all duration-500 hover:border-[#FFD700]/60 hover:shadow-[0_0_50px_rgba(201,168,76,0.3)] sm:p-12 lg:p-16"
        >
          {/* Animated gradient border */}
          <motion.div
            className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#C9A84C]/0 via-[#C9A84C]/20 to-[#C9A84C]/0 opacity-0 blur-xl"
            animate={{ opacity: isHovered ? 0.5 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Corner accents with animation */}
          <motion.div
            className="absolute left-0 top-0 h-16 w-16 rounded-tl-3xl border-l-2 border-t-2 border-[#FFD700]/50"
            animate={{
              borderColor: isHovered ? "#FFD700" : "rgba(255,215,0,0.5)",
            }}
          />
          <motion.div
            className="absolute right-0 top-0 h-16 w-16 rounded-tr-3xl border-r-2 border-t-2 border-[#FFD700]/50"
            animate={{
              borderColor: isHovered ? "#FFD700" : "rgba(255,215,0,0.5)",
            }}
          />
          <motion.div
            className="absolute bottom-0 left-0 h-16 w-16 rounded-bl-3xl border-b-2 border-l-2 border-[#FFD700]/50"
            animate={{
              borderColor: isHovered ? "#FFD700" : "rgba(255,215,0,0.5)",
            }}
          />
          <motion.div
            className="absolute bottom-0 right-0 h-16 w-16 rounded-br-3xl border-b-2 border-r-2 border-[#FFD700]/50"
            animate={{
              borderColor: isHovered ? "#FFD700" : "rgba(255,215,0,0.5)",
            }}
          />

          {/* Content */}
          <div className="relative z-10">
            {/* Animated badge */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 px-4 py-1.5 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A84C]">
                Available for Work
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-[family-name:var(--font-orbitron)] text-3xl font-black uppercase leading-tight tracking-tighter text-[#F5F5F5] sm:text-4xl lg:text-5xl"
            >
              Ready to Start Your{" "}
              <span className="relative inline-block">
                <span className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/20 to-[#FFD700]/20 blur-xl" />
                <span className="relative bg-gradient-to-r from-[#FFD700] to-[#C9A84C] bg-clip-text text-transparent">
                  Project?
                </span>
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mx-auto mt-4 max-w-2xl text-base text-[#A0A0A0] sm:text-lg"
            >
              Whether it&apos;s an electrical fix, a solar installation, or a brand new website — I&apos;m just one message away.
            </motion.p>

            {/* Quick Contact Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm"
            >
              <div className="flex items-center gap-2 text-gray-400">
                <PhoneIcon className="h-4 w-4 text-[#C9A84C]" />
                <span>{contactInfo.phone1}</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-[#C9A84C]/50" />
              <div className="flex items-center gap-2 text-gray-400">
                <EnvelopeIcon className="h-4 w-4 text-[#C9A84C]" />
                <span className="text-xs">{contactInfo.email}</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              {/* WhatsApp Button */}
              <motion.a
                href={`https://wa.me/${contactInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-[#25D366] px-8 py-4 font-[family-name:var(--font-orbitron)] text-sm font-bold uppercase tracking-[0.15em] text-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#25D366]/40"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                <ChatBubbleLeftRightIcon className="h-5 w-5" />
                <span>Chat on WhatsApp</span>
              </motion.a>

              {/* Contact Button */}
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl border-2 border-[#C9A84C] bg-transparent px-8 py-4 font-[family-name:var(--font-orbitron)] text-sm font-bold uppercase tracking-[0.15em] text-[#FFD700] transition-all duration-300 hover:bg-[#C9A84C]/10 hover:shadow-lg hover:shadow-[#C9A84C]/20"
              >
                <span className="absolute inset-0 -translate-y-full bg-gradient-to-b from-[#C9A84C]/5 to-transparent transition-transform duration-500 group-hover:translate-y-0" />
                <EnvelopeIcon className="h-5 w-5" />
                <span>Contact Form</span>
                <motion.span
                  className="inline-block"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                >
                  →
                </motion.span>
              </motion.a>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500"
            >
              <div className="flex items-center gap-2">
                <span className="text-[#FFD700]">✓</span>
                <span>Free Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#FFD700]">✓</span>
                <span>No Hidden Costs</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#FFD700]">✓</span>
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#FFD700]">✓</span>
                <span>Fast Turnaround</span>
              </div>
            </motion.div>

            {/* Response Time Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-black/40 px-3 py-1"
            >
              <span className="text-xs text-gray-500">⏱ Typical response time:</span>
              <span className="text-xs font-bold text-[#FFD700]">&lt; 2 hours</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}