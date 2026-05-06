"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-black/70 border-b border-[#C9A84C]/40"
          : "bg-black/40 backdrop-blur-sm border-b border-transparent"
      }`}
      style={
        scrolled
          ? { boxShadow: "0 0 24px rgba(201,168,76,0.15)" }
          : undefined
      }
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-[family-name:var(--font-goldman)] text-lg tracking-widest text-[#FFD700] sm:text-xl"
        >
          <span className="text-[#FFD700] drop-shadow-[0_0_8px_#FFD70080]">
            ⚡
          </span>
          <span>
            AZ.<span className="text-[#C9A84C]">Electric</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`group relative font-[family-name:var(--font-rajdhani)] text-sm font-semibold uppercase tracking-[0.2em] transition-colors ${
                    active
                      ? "text-[#FFD700]"
                      : "text-[#F5F5F5]/80 hover:text-[#FFD700]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#C9A84C] to-[#FFD700] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md border border-[#C9A84C]/40 p-2 text-[#FFD700] transition hover:bg-[#C9A84C]/10 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? (
            <XMarkIcon className="h-5 w-5" />
          ) : (
            <Bars3Icon className="h-5 w-5" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#C9A84C]/30 bg-black/90 backdrop-blur md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`block rounded px-3 py-3 font-[family-name:var(--font-rajdhani)] text-sm font-semibold uppercase tracking-[0.2em] transition ${
                        active
                          ? "bg-[#C9A84C]/15 text-[#FFD700]"
                          : "text-[#F5F5F5]/85 hover:bg-[#C9A84C]/10 hover:text-[#FFD700]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
