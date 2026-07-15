"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Reveal from "./Reveal";
import { innerSkills, outerSkills } from "@/data";
import type { TechItem } from "@/data";

/* ─── Design constants (all px on a 640 × 640 canvas) ────────────────── */
const DESIGN = 640;
const CX = DESIGN / 2;  // 320 — canvas center
const RING_1 = 120;          // inner decorative ring radius
const RING_2 = 230;          // outer decorative ring radius
const ORBIT_R1 = 182;         // inner icons orbit (outside RING_1 + gap)
const ORBIT_R2 = 298;         // outer icons orbit (outside RING_2 + gap)
const ICON_SZ_1 = 54;
const ICON_SZ_2 = 58;


/* ─── One orbit group (all icons on the same ring) ───────────────────── */
interface OrbitGroupProps {
  items: TechItem[];
  orbitRadius: number;
  iconSize: number;
  duration: number;
  ccw?: boolean;
  inView: boolean;
  revealDelay?: number;
}

function OrbitGroup({
  items, orbitRadius, iconSize, duration, ccw = false, inView, revealDelay = 0,
}: OrbitGroupProps) {
  if (!inView) return null;
  const half = iconSize / 2;

  return (
    /* Zero-size anchor div, centred on CX,CX, spins as one unit */
    <div
      className="absolute pointer-events-none"
      style={{
        top: CX, left: CX,
        width: 0, height: 0,
        animation: `${ccw ? "sk-ccw" : "sk-cw"} ${duration}s linear infinite`,
      }}
    >
      {items.map(({ Icon, label, color }, i) => {
        const deg = (360 / items.length) * i - 90;   // first item at 12 o'clock
        const rad = (deg * Math.PI) / 180;
        const x = Math.round(Math.cos(rad) * orbitRadius);
        const y = Math.round(Math.sin(rad) * orbitRadius);

        return (
          <motion.div
            key={label}
            className="absolute pointer-events-auto group"
            style={{
              left: x - half, top: y - half,
              width: iconSize, height: iconSize,
              /* counter-rotate so icon always faces up */
              animation: `${ccw ? "sk-cw" : "sk-ccw"} ${duration}s linear infinite`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: revealDelay + i * 0.09,
              duration: 0.45,
              ease: [0.34, 1.56, 0.64, 1],
            }}
          >
            {/* Icon bubble */}
            <div
              className="w-full h-full rounded-full flex items-center justify-center border border-white/[0.12]"
              style={{
                background:
                  "radial-gradient(circle at 38% 35%, rgba(255,255,255,0.13) 0%, rgba(8,8,12,0.82) 100%)",
                boxShadow: `0 0 22px 6px ${color}2e, inset 0 0 14px ${color}16`,
              }}
            >
              <Icon
                style={{ color, fontSize: iconSize * 0.42 }}
                aria-label={label}
              />
            </div>

            {/* Hover label */}
            <span
              className="absolute -bottom-7 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{ color }}
            >
              {label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ─── Main component ──────────────────────────────────────────────────── */
export default function Skills() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const inView = useInView(wrapperRef, { once: true, margin: "-60px" });

  /* Scale the fixed-size canvas to fit the responsive container */
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0].contentRect.width;
      setScale(Math.min(1, w / DESIGN));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* Glow dots placed on the rings */
  const glowDots = [
    { r: RING_1, deg: 0 },
    { r: RING_1, deg: 180 },
    { r: RING_2, deg: 60 },
    { r: RING_2, deg: 240 },
  ];

  return (
    <section
      id="skills"
      className="relative border-b border-line overflow-hidden"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 52%, rgba(61,92,255,0.09) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-28">
        {/* Section header */}
        <div className="flex items-end justify-between mb-20 flex-wrap gap-4">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Tech Stack
            </p>
          </Reveal>
          <Reveal direction="right">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              Tools I build with daily.
            </p>
          </Reveal>
        </div>

        {/* ── Responsive orbit canvas ──────────────────────────────────── */}
        {/*
            Outer wrapper: responsive square (aspect-ratio keeps height = width).
            Inner canvas: always 640 × 640 px, scaled via transform to fit.
        */}
        <div className="flex justify-center">
          <div
            ref={wrapperRef}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: DESIGN,
              aspectRatio: "1 / 1",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0, left: 0,
                width: DESIGN, height: DESIGN,
                transformOrigin: "top left",
                transform: `scale(${scale})`,
              }}
            >
              {/* ── Decorative SVG rings ──────────────────────────────── */}
              <svg
                aria-hidden
                suppressHydrationWarning
                style={{ position: "absolute", inset: 0 }}
                width={DESIGN}
                height={DESIGN}
                viewBox={`0 0 ${DESIGN} ${DESIGN}`}
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <filter
                    id="sk-glow"
                    x="-80%" y="-80%"
                    width="260%" height="260%"
                  >
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <radialGradient id="sk-hub" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(61,92,255,0.38)" />
                    <stop offset="100%" stopColor="rgba(61,92,255,0)" />
                  </radialGradient>
                </defs>

                {/* Center ambient fill */}
                <circle
                  cx={CX} cy={CX} r={RING_1 * 0.8}
                  fill="url(#sk-hub)"
                />

                {/* Innermost tiny ring */}
                <circle
                  cx={CX} cy={CX} r={RING_1 * 0.45}
                  fill="none"
                  stroke="rgba(61,92,255,0.18)"
                  strokeWidth="1"
                  strokeDasharray="2 8"
                />

                {/* Ring 1 (inner orbit track) */}
                <circle
                  cx={CX} cy={CX} r={RING_1}
                  fill="none"
                  stroke="rgba(61,92,255,0.32)"
                  strokeWidth="1.5"
                  strokeDasharray="4 9"
                />

                {/* Faint mid ring (between two icon orbits) */}
                <circle
                  cx={CX} cy={CX}
                  r={(ORBIT_R1 + ORBIT_R2) / 2}
                  fill="none"
                  stroke="rgba(61,92,255,0.09)"
                  strokeWidth="1"
                  strokeDasharray="2 14"
                />

                {/* Ring 2 (outer orbit track) */}
                <circle
                  cx={CX} cy={CX} r={RING_2}
                  fill="none"
                  stroke="rgba(61,92,255,0.24)"
                  strokeWidth="1.5"
                  strokeDasharray="4 9"
                />

                {/* Pulsing glow dots on rings */}
                {glowDots.map(({ r, deg }, idx) => {
                  const rad = (deg * Math.PI) / 180;
                  const dx = Math.round(CX + r * Math.cos(rad));
                  const dy = Math.round(CX + r * Math.sin(rad));
                  return (
                    <motion.circle
                      key={idx}
                      cx={dx} cy={dy}
                      r={3.5}
                      fill="rgba(61,92,255,0.95)"
                      filter="url(#sk-glow)"
                      animate={{ opacity: [0.25, 1, 0.25], r: [2, 4.5, 2] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        delay: idx * 0.65,
                        ease: "easeInOut",
                      }}
                    />
                  );
                })}
              </svg>

              {/* ── Center hub (glowing orb, no text) ────────────────── */}
              <motion.div
                className="absolute flex items-center justify-center"
                style={{
                  top: CX, left: CX,
                  width: RING_1 * 1.15,
                  height: RING_1 * 1.15,
                  transform: "translate(-50%, -50%)",
                }}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
              >
                {/* Pulsing halos */}
                {[1.0, 0.68, 0.44].map((s, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full border"
                    style={{ borderColor: "rgba(61,92,255,0.3)" }}
                    animate={{
                      scale: [s, s * 1.12, s],
                      opacity: [0.55, 0.1, 0.55],
                    }}
                    transition={{
                      duration: 3.2 + i * 0.8,
                      repeat: Infinity,
                      delay: i * 0.9,
                      ease: "easeInOut",
                    }}
                  />
                ))}

                {/* Core dot */}
                <div
                  className="w-9 h-9 rounded-full z-10"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(61,92,255,0.95) 0%, rgba(61,92,255,0.25) 100%)",
                    boxShadow:
                      "0 0 35px 12px rgba(61,92,255,0.55), 0 0 70px 25px rgba(61,92,255,0.22)",
                  }}
                />
              </motion.div>

              {/* ── Orbiting icons ────────────────────────────────────── */}
              <OrbitGroup
                items={innerSkills}
                orbitRadius={ORBIT_R1}
                iconSize={ICON_SZ_1}
                duration={32}
                ccw={false}
                inView={inView}
                revealDelay={0.4}
              />
              <OrbitGroup
                items={outerSkills}
                orbitRadius={ORBIT_R2}
                iconSize={ICON_SZ_2}
                duration={52}
                ccw={true}
                inView={inView}
                revealDelay={0.65}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Spin keyframes */}
      <style>{`
        @keyframes sk-cw  { to { transform: rotate( 360deg); } }
        @keyframes sk-ccw { to { transform: rotate(-360deg); } }
      `}</style>
    </section>
  );
}
