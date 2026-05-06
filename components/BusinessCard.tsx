"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function BusinessCard() {
  const [flipped, setFlipped] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setFlipped((v) => !v), 4000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Perspective wrapper — fixed size, scales on small screens */}
      <div
        className="card-float w-[85vw] max-w-[420px] sm:w-[420px]"
        style={{ aspectRatio: "420 / 236", perspective: "1400px" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onClick={() => setFlipped((v) => !v)}
        role="button"
        tabIndex={0}
        aria-label="Business card. Click to flip."
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((v) => !v);
          }
        }}
      >
        {/* Inner flipper — width/height 100% */}
        <div
          className="relative cursor-pointer"
          style={{
            width: "100%",
            height: "100%",
            transformStyle: "preserve-3d",
            transition: "transform 0.9s cubic-bezier(0.4, 0.0, 0.2, 1)",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Front face */}
          <div
            className="overflow-hidden rounded-2xl border border-[#C9A84C]/50"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(0deg)",
            }}
          >
            <Image
              src="/front-card.png"
              alt="AZ Electronic & AZ Tech business card front"
              fill
              priority
              sizes="(max-width: 640px) 85vw, 420px"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Back face */}
          <div
            className="overflow-hidden rounded-2xl border border-[#C9A84C]/50"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <Image
              src="/back-card.png"
              alt="AZ Electronic & AZ Tech business card back"
              fill
              sizes="(max-width: 640px) 85vw, 420px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </div>

      <p className="font-[family-name:var(--font-rajdhani)] text-xs uppercase tracking-[0.3em] text-[#C9A84C]/70">
        Hover to pause · Click to flip
      </p>
    </div>
  );
}
