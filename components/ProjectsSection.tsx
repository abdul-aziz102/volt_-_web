"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { projects, type Project } from "@/lib/data";
import { EyeIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

function ProjectImage({ type, title }: { type: Project["type"]; title: string }) {
  const accent = type === "tech" ? "#C9A84C" : "#FFD700";
  const gradientFrom = type === "tech" ? "from-[#1a1400]" : "from-[#140e00]";
  const gradientTo = type === "tech" ? "to-[#0a0a0a]" : "to-[#0a0a0a]";
  
  return (
    <div className="relative h-52 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-[#0a0a0a] via-[#1a1400] to-[#0a0a0a] group-hover:scale-105 transition-transform duration-500">
      {/* Animated Circuit Pattern */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40 transition-opacity duration-500 group-hover:opacity-70"
        viewBox="0 0 400 220"
        fill="none"
      >
        <defs>
          <pattern
            id={`grid-${type}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke={`${accent}15`}
              strokeWidth="1"
            />
            <circle cx="40" cy="40" r="1.5" fill={`${accent}30`} />
          </pattern>
          <linearGradient id={`grad-${type}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.1" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        
        <rect width="400" height="220" fill={`url(#grid-${type})`} />
        
        {/* Circuit traces */}
        <g stroke={accent} strokeWidth="1.5" opacity="0.4" fill="none">
          <path d="M0 60 H120 L150 90 H250 L280 60 H400" className="circuit-line" />
          <path d="M0 140 H90 L120 110 H200 L230 140 H400" className="circuit-line" />
          <path d="M80 180 L80 150 L100 130" className="circuit-line" />
          <path d="M300 80 L300 50 L320 30" className="circuit-line" />
        </g>
        
        {/* Nodes */}
        <g fill={accent}>
          <circle cx="120" cy="60" r="3" fillOpacity="0.6">
            <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="150" cy="90" r="3" fillOpacity="0.6">
            <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" begin="0.5s" />
          </circle>
          <circle cx="280" cy="60" r="3" fillOpacity="0.6">
            <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" begin="1s" />
          </circle>
          <circle cx="120" cy="110" r="2" fillOpacity="0.4" />
          <circle cx="230" cy="140" r="2" fillOpacity="0.4" />
        </g>
      </svg>

      {/* Main Icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="absolute inset-0 blur-xl bg-gradient-to-r from-[#C9A84C]/30 to-[#FFD700]/30 rounded-full" />
          <span
            className="relative text-7xl"
            style={{ filter: `drop-shadow(0 0 20px ${accent})` }}
          >
            {type === "tech" ? "💻" : "⚡"}
          </span>
        </motion.div>
      </div>

      {/* Type Badge */}
      <div className="absolute left-4 top-4 rounded-full border border-[#C9A84C]/40 bg-black/80 px-3 py-1 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#FFD700]">
            {type === "tech" ? "Tech Project" : "Electrical Project"}
          </span>
        </div>
      </div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
}

function ProjectCard({ project, idx }: { project: Project; idx: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: idx * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#C9A84C]/20 bg-gradient-to-br from-[#111111] to-[#0a0a0a] transition-all duration-500 hover:border-[#FFD700]/60 hover:shadow-2xl hover:shadow-[#C9A84C]/10"
    >
      {/* Animated border glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#C9A84C]/0 via-[#C9A84C]/20 to-[#C9A84C]/0 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

      <ProjectImage type={project.type} title={project.title} />

      <div className="relative flex flex-1 flex-col p-5 sm:p-6">
        {/* Title with animated underline */}
        <div>
          <h3 className="font-[family-name:var(--font-orbitron)] text-lg font-bold uppercase tracking-wide text-[#F5F5F5] transition-all duration-300 group-hover:text-[#FFD700] sm:text-xl">
            {project.title}
          </h3>
          <motion.div
            className="mt-1 h-[2px] w-0 bg-gradient-to-r from-[#C9A84C] to-[#FFD700] transition-all duration-500 group-hover:w-full"
            initial={false}
            animate={{ width: isHovered ? "100%" : 0 }}
          />
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: idx * 0.1 + 0.2 + i * 0.05 }}
              className="rounded-full border border-[#C9A84C]/40 bg-[#C9A84C]/5 px-2.5 py-1 font-[family-name:var(--font-rajdhani)] text-xs font-semibold tracking-wide text-[#C9A84C] transition-all duration-300 hover:border-[#FFD700] hover:bg-[#C9A84C]/10 hover:text-[#FFD700]"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#C9A84C]/15 pt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#C9A84C] to-[#FFD700] px-4 py-2 font-[family-name:var(--font-orbitron)] text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:shadow-lg hover:shadow-[#C9A84C]/30"
          >
            <EyeIcon className="h-3 w-3" />
            <span>Preview</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-lg border border-[#C9A84C]/40 bg-transparent px-4 py-2 font-[family-name:var(--font-orbitron)] text-xs font-bold uppercase tracking-wider text-[#C9A84C] transition-all duration-300 hover:border-[#FFD700] hover:bg-[#C9A84C]/10"
          >
            <span>Details</span>
            <ArrowTopRightOnSquareIcon className="h-3 w-3" />
          </motion.button>
        </div>

        {/* Coming Soon Overlay (if needed) */}
        {project.status === "coming-soon" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm">
            <div className="rounded-full border border-[#C9A84C] bg-black/90 px-4 py-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFD700]">
                Coming Soon
              </span>
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // Categorize projects
  const techProjects = projects.filter(p => p.type === "tech");
  const electricProjects = projects.filter(p => p.type === "electric");

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-gradient-to-b from-[#0A0A0A] to-[#070707] py-20 sm:py-28 lg:py-32">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.05),_transparent_70%)]" />
        
        {/* Animated particles */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-[#C9A84C]"
              style={{
                left: `${(i * 41) % 100}%`,
                top: `${(i * 67) % 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + (i % 5) * 0.4,
                delay: (i % 7) * 0.3,
                repeat: Infinity,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, type: "spring" }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A84C]">
              Our Portfolio
            </span>
          </motion.div>

          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl font-black uppercase tracking-tighter text-[#F5F5F5] sm:text-5xl lg:text-6xl">
            Featured{" "}
            <span className="relative inline-block">
              <span className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/20 to-[#FFD700]/20 blur-xl" />
              <span className="relative bg-gradient-to-r from-[#FFD700] to-[#C9A84C] bg-clip-text text-transparent">
                Projects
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
            className="mx-auto mt-6 max-w-2xl text-base text-gray-400 sm:text-lg"
          >
            Showcasing excellence in electrical and tech solutions
          </motion.p>
        </motion.div>

        {/* Project Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12 flex flex-wrap justify-center gap-6"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-[#FFD700]">{projects.length}+</div>
            <div className="text-xs uppercase tracking-wider text-gray-500">Total Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#C9A84C]">{techProjects.length}</div>
            <div className="text-xs uppercase tracking-wider text-gray-500">Tech Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#FFD700]">{electricProjects.length}</div>
            <div className="text-xs uppercase tracking-wider text-gray-500">Electrical Projects</div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} idx={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-12 text-center sm:mt-16"
        >
          <a
            href="/projects"
            className="group inline-flex items-center gap-3 rounded-lg border-2 border-[#C9A84C] px-8 py-4 font-[family-name:var(--font-orbitron)] text-sm font-bold uppercase tracking-wider text-[#FFD700] transition-all duration-300 hover:bg-[#C9A84C]/10 hover:shadow-lg hover:shadow-[#C9A84C]/20"
          >
            <span>View All Projects</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
              className="text-lg"
            >
              →
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}