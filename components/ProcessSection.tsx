"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChatBubbleLeftRightIcon, DocumentCheckIcon, WrenchScrewdriverIcon, RocketLaunchIcon } from "@heroicons/react/24/outline";

const steps = [
  {
    n: "01",
    title: "Discuss",
    desc: "Hop on a call or chat — share what you need.",
    longDesc: "Deep dive into requirements, goals, and expectations",
    icon: ChatBubbleLeftRightIcon,
    color: "#FFD700",
    duration: "30-60 min",
  },
  {
    n: "02",
    title: "Plan",
    desc: "Clear scope, timeline & honest pricing.",
    longDesc: "Detailed project roadmap with milestone planning",
    icon: DocumentCheckIcon,
    color: "#C9A84C",
    duration: "2-3 days",
  },
  {
    n: "03",
    title: "Build",
    desc: "Hands-on work with regular updates.",
    longDesc: "Agile development with weekly progress reports",
    icon: WrenchScrewdriverIcon,
    color: "#FFD700",
    duration: "2-6 weeks",
  },
  {
    n: "04",
    title: "Deliver",
    desc: "Tested, polished & yours to use.",
    longDesc: "Quality assurance, deployment, and handover",
    icon: RocketLaunchIcon,
    color: "#C9A84C",
    duration: "Lifetime support",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-gradient-to-b from-[#070707] to-[#0A0A0A] py-20 sm:py-28 lg:py-32">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.05),_transparent_70%)]" />
        
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute h-full w-full bg-[linear-gradient(45deg,#C9A84C20_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>

        {/* Glowing orbs */}
        <motion.div
          className="absolute -left-40 top-1/2 h-96 w-96 rounded-full bg-[#C9A84C]/5 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-16 lg:mb-20"
        >
          {/* Step Counter Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, type: "spring" }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A84C]">
              Simple 4-Step Process
            </span>
          </motion.div>

          {/* Main Title */}
          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl font-black uppercase tracking-tighter text-[#F5F5F5] sm:text-5xl lg:text-6xl">
            How It{" "}
            <span className="relative inline-block">
              <span className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/20 to-[#FFD700]/20 blur-xl" />
              <span className="relative bg-gradient-to-r from-[#FFD700] to-[#C9A84C] bg-clip-text text-transparent">
                Works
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
            A streamlined approach to bring your vision to life efficiently
          </motion.p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting lines - Desktop */}
          <div className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent lg:block" />
          <div className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#FFD700]/20 to-transparent blur-sm lg:block" />

          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;
              
              return (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  onHoverStart={() => setActiveStep(index)}
                  onHoverEnd={() => setActiveStep(null)}
                  className="group relative cursor-pointer"
                >
                  {/* Step Number Background */}
                  <div className="absolute -right-2 -top-2 text-7xl font-black text-[#C9A84C]/5 transition-all duration-300 group-hover:text-[#C9A84C]/10 sm:text-8xl">
                    {step.n}
                  </div>

                  {/* Card */}
                  <div className="relative h-full overflow-hidden rounded-2xl border border-[#C9A84C]/20 bg-gradient-to-br from-[#111111] to-[#0a0a0a] p-6 transition-all duration-500 hover:border-[#FFD700]/50 hover:shadow-2xl hover:shadow-[#C9A84C]/10 sm:p-7">
                    {/* Glow effect on hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0 }}
                    />

                    {/* Step Indicator Dot */}
                    <div className="absolute right-4 top-4 flex items-center gap-2">
                      <div className="relative">
                        <div className="h-2 w-2 rounded-full bg-[#C9A84C]/30 transition-all duration-300 group-hover:bg-[#FFD700] group-hover:shadow-lg group-hover:shadow-[#FFD700]/50" />
                        {index < steps.length - 1 && (
                          <div className="absolute left-3 top-0 hidden h-[2px] w-8 bg-[#C9A84C]/30 lg:block" />
                        )}
                      </div>
                    </div>

                    {/* Icon Section */}
                    <div className="relative mb-5">
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#C9A84C]/20 to-[#FFD700]/20 blur-xl transition-opacity duration-300 group-hover:opacity-100" />
                      <motion.div
                        className="relative inline-flex h-14 w-14 items-center justify-center rounded-xl border border-[#C9A84C]/40 bg-[#C9A84C]/10 text-[#FFD700] transition-all duration-300 group-hover:scale-110 group-hover:border-[#FFD700] group-hover:bg-[#C9A84C]/20 sm:h-16 sm:w-16"
                        animate={{
                          rotate: isActive ? [0, -5, 5, 0] : 0,
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="relative">
                      {/* Step Number */}
                      <div className="mb-2 font-mono text-sm font-bold tracking-wider text-[#C9A84C]/70">
                        STEP {step.n}
                      </div>

                      <h3 className="font-[family-name:var(--font-orbitron)] text-xl font-bold uppercase tracking-wider text-[#FFD700] transition-colors duration-300 group-hover:text-[#FFD700]/90">
                        {step.title}
                      </h3>

                      <p className="mt-2 font-[family-name:var(--font-rajdhani)] text-sm text-[#A0A0A0] transition-colors duration-300 sm:text-base">
                        {step.desc}
                      </p>

                      {/* Extended Info on Hover */}
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: isActive ? "auto" : 0,
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-2 border-t border-[#C9A84C]/20 pt-3">
                          <p className="text-xs text-gray-500">{step.longDesc}</p>
                          <div className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2 py-1">
                            <span className="text-[10px] text-[#C9A84C]">⏱</span>
                            <span className="text-[10px] text-gray-400">{step.duration}</span>
                          </div>
                        </div>
                      </motion.div>

                      {/* Progress Arrow */}
                      <motion.div
                        className="absolute bottom-0 right-0 text-[#C9A84C] opacity-0 transition-all duration-300 group-hover:opacity-100"
                        initial={{ x: -10 }}
                        animate={{ x: isActive ? 0 : -10 }}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-16 text-center sm:mt-20"
        >
          <div className="inline-flex flex-col items-center gap-4 rounded-2xl border border-[#C9A84C]/20 bg-gradient-to-r from-[#C9A84C]/5 to-transparent p-6 sm:flex-row sm:p-8">
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#C9A84C]">
                Ready to Start?
              </p>
              <p className="text-lg font-bold text-[#FFD700] sm:text-xl">
                Let's bring your project to life
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#C9A84C] to-[#FFD700] px-6 py-3 font-bold uppercase tracking-wider text-black transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#C9A84C]/30 sm:px-8 sm:py-4"
            >
              <span>Start Your Project</span>
              <span className="text-lg">→</span>
            </a>
          </div>
        </motion.div>

        {/* Timeline Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-8 text-center"
        >
          <p className="text-xs text-gray-600">
            Typical project timeline: 2-6 weeks from discussion to delivery
          </p>
        </motion.div>
      </div>
    </section>
  );
}