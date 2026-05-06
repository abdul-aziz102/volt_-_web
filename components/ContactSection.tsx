"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  PhoneIcon,
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
  MapPinIcon,
  ClockIcon,
  DocumentArrowDownIcon,
} from "@heroicons/react/24/outline";
import { contactInfo } from "@/lib/data";

export default function ContactSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const whatsappUrl = `https://wa.me/${contactInfo.whatsapp}`;

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-gradient-to-b from-[#0A0A0A] to-[#070707] py-20 sm:py-28 lg:py-32">
      {/* Enhanced Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(201,168,76,0.08),_transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,215,0,0.05),_transparent_60%)]" />
        
        {/* Animated particles (deterministic — no hydration mismatch) */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-[#C9A84C]/40"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4 + (i % 5) * 0.4,
              delay: (i % 7) * 0.3,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, type: "spring" }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A84C]">
              Connect With Me
            </span>
          </motion.div>

          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl font-black uppercase tracking-tighter text-[#F5F5F5] sm:text-5xl lg:text-6xl">
            Get In{" "}
            <span className="relative inline-block">
              <span className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/20 to-[#FFD700]/20 blur-xl" />
              <span className="relative bg-gradient-to-r from-[#FFD700] to-[#C9A84C] bg-clip-text text-transparent">
                Touch
              </span>
            </span>
          </h2>

          <motion.div
            className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-6 max-w-xl text-base text-[#A0A0A0] sm:text-lg"
          >
            Ready to power up your home or launch your next digital project? Let's connect and bring your ideas to life.
          </motion.p>
        </motion.div>

        {/* Main Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, type: "spring" }}
          className="relative rounded-2xl border border-[#C9A84C]/30 bg-gradient-to-br from-[#111111] via-[#0c0c0c] to-[#111111] p-6 shadow-2xl transition-all duration-500 hover:border-[#FFD700]/50 hover:shadow-[0_0_50px_rgba(201,168,76,0.2)] sm:p-8 lg:p-10"
        >
          {/* Decorative corners */}
          <div className="absolute left-0 top-0 h-12 w-12 rounded-tl-2xl border-l-2 border-t-2 border-[#FFD700]/50" />
          <div className="absolute right-0 top-0 h-12 w-12 rounded-tr-2xl border-r-2 border-t-2 border-[#FFD700]/50" />
          <div className="absolute bottom-0 left-0 h-12 w-12 rounded-bl-2xl border-b-2 border-l-2 border-[#FFD700]/50" />
          <div className="absolute bottom-0 right-0 h-12 w-12 rounded-br-2xl border-b-2 border-r-2 border-[#FFD700]/50" />

          {/* Contact Methods Grid */}
          <div className="relative grid gap-5 sm:grid-cols-2 lg:gap-6">
            <ContactItem
              icon={<PhoneIcon className="h-6 w-6" />}
              label="Call Me Directly"
              lines={[
                { text: contactInfo.phone1, href: `tel:${contactInfo.phone1}`, primary: true },
                { text: contactInfo.phone2, href: `tel:${contactInfo.phone2}`, primary: false },
              ]}
              delay={0.1}
            />
            <ContactItem
              icon={<EnvelopeIcon className="h-6 w-6" />}
              label="Send an Email"
              lines={[
                { text: contactInfo.email, href: `mailto:${contactInfo.email}`, primary: true },
              ]}
              delay={0.2}
            />
          </div>

          {/* Location & Availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <div className="flex items-center gap-3 rounded-lg border border-[#C9A84C]/20 bg-black/30 p-3">
              <MapPinIcon className="h-5 w-5 text-[#C9A84C]" />
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500">Location</p>
                <p className="text-sm font-semibold text-[#F5F5F5]">Pakistan (Remote Worldwide)</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-[#C9A84C]/20 bg-black/30 p-3">
              <ClockIcon className="h-5 w-5 text-[#C9A84C]" />
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500">Response Time</p>
                <p className="text-sm font-semibold text-[#F5F5F5]">&lt; 2 hours</p>
              </div>
            </div>
          </motion.div>

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex justify-center"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] px-8 py-4 font-[family-name:var(--font-orbitron)] text-base font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#25D366]/40 sm:px-10 sm:py-5"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
              <ChatBubbleLeftRightIcon className="h-6 w-6" />
              <span>Chat on WhatsApp</span>
              <span className="text-xs opacity-80">(Fastest Response)</span>
            </motion.a>
          </motion.div>

          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-6 flex items-center justify-center gap-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            <span className="text-xs uppercase tracking-wider text-gray-500">Available for new projects</span>
          </motion.div>

          {/* Business Hours */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-6 rounded-lg border border-[#C9A84C]/20 bg-black/20 p-4 text-center"
          >
            <p className="text-xs uppercase tracking-wider text-gray-500">Business Hours</p>
            <p className="mt-1 text-sm text-[#F5F5F5]">Monday - Saturday: 9:00 AM - 8:00 PM PST</p>
            <p className="text-xs text-gray-600">Sunday: Emergency support only</p>
          </motion.div>

          {/* vCard Download */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-6 text-center"
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#C9A84C] transition-colors hover:text-[#FFD700]"
            >
              <DocumentArrowDownIcon className="h-4 w-4" />
              <span>Download vCard / Contact Info</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Additional Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-gray-600">
            📍 Serving clients worldwide | 🇵🇰 Based in Pakistan
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ContactItem({
  icon,
  label,
  lines,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  lines: { text: string; href: string; primary?: boolean }[];
  delay: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const itemRef = useRef(null);
  const isInView = useInView(itemRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-xl border border-[#C9A84C]/20 bg-gradient-to-r from-black/40 to-transparent p-5 transition-all duration-300 hover:border-[#FFD700]/60 hover:bg-[#C9A84C]/[0.06] sm:p-6"
    >
      {/* Animated gradient overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/0 via-[#C9A84C]/5 to-transparent"
        initial={{ x: "-100%" }}
        animate={{ x: isHovered ? "100%" : "-100%" }}
        transition={{ duration: 0.6 }}
      />

      <div className="relative flex gap-4">
        {/* Icon with animation */}
        <motion.div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C9A84C]/50 bg-[#C9A84C]/10 text-[#FFD700] transition-all duration-300 group-hover:scale-110 group-hover:border-[#FFD700] group-hover:bg-[#C9A84C]/20"
          animate={{
            rotate: isHovered ? [0, -5, 5, 0] : 0,
          }}
          transition={{ duration: 0.5 }}
        >
          {icon}
        </motion.div>

        <div className="min-w-0 flex-1">
          <p className="font-[family-name:var(--font-rajdhani)] text-xs font-bold uppercase tracking-[0.3em] text-[#C9A84C]">
            {label}
          </p>
          <div className="mt-2 flex flex-col gap-1">
            {lines.map((line, idx) => (
              <motion.a
                key={line.text}
                href={line.href}
                whileHover={{ x: 5 }}
                className={`truncate font-[family-name:var(--font-rajdhani)] text-base font-semibold transition-all duration-300 hover:text-[#FFD700] ${
                  line.primary ? "text-[#F5F5F5]" : "text-gray-400"
                }`}
              >
                {line.text}
                {line.primary && (
                  <span className="ml-2 text-xs font-normal text-[#C9A84C]">(Preferred)</span>
                )}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}