"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { projects, statusConfig } from "@/data";
import type { ProjectStatus } from "@/data";


/* ─── Card image with hover animations ──────────────────────────────── */
function CardImage({ src }: { src: string }) {
  return (
    <>
      {/* Image — zooms in slightly on hover */}
      <div className="absolute inset-0 transition-transform duration-700 ease-out scale-100 group-hover:scale-110">
        <Image
          src={src}
          alt="Project preview"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain"
          priority={false}
        />
      </div>

      {/* Dark base overlay — lightens a touch on hover for the reveal layer */}
      <div className="absolute inset-0 bg-bg/40 group-hover:bg-bg/20 transition-colors duration-500" />

      {/* Bottom gradient overlay — slides up from below on hover */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/3 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
        style={{
          background:
            "linear-gradient(to top, rgba(8,8,12,0.95) 0%, rgba(8,8,12,0.6) 55%, transparent 100%)",
        }}
      />

      {/* "View Project" label — fades + slides up on hover */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-5 py-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
          View Project
        </span>
        <ArrowUpRight size={14} className="text-accent" />
      </div>
    </>
  );
}

/* ─── Fallback placeholder (shown when image path is not yet added) ─── */
function CardPlaceholder({ index }: { index: string }) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse at 40% 40%, rgba(61,92,255,0.12) 0%, rgba(8,8,12,0.7) 100%)",
      }}
    >
      <span
        className="font-display select-none"
        style={{ fontSize: "6rem", color: "rgba(61,92,255,0.18)", lineHeight: 1 }}
      >
        {index}
      </span>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative border-b border-line">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-28">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Selected Work
            </p>
          </Reveal>
          <Reveal direction="right">
            <a
              href="https://github.com/MuhRijalulAwal"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted hover:text-accent transition-colors flex items-center gap-1"
            >
              View All Projects <ArrowUpRight size={13} />
            </a>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.index} delay={i * 0.05} direction="up">
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p }: { p: (typeof projects)[number] }) {
  const cfg = statusConfig[p.status as ProjectStatus];

  return (
    <div className="group relative rounded-2xl border border-line overflow-hidden bg-panel hover:border-accent/50 transition-colors flex flex-col">
      {/* ── Card image header ── */}
      <div className="relative h-52 overflow-hidden border-b border-line bg-panel-2 shrink-0">
        {p.image
          ? <CardImage src={p.image} />
          : <CardPlaceholder index={p.index} />
        }
        {/* Index badge — always on top */}
        <span className="absolute top-4 left-4 font-mono text-[11px] text-accent z-10 bg-bg/60 backdrop-blur-sm px-2 py-0.5 rounded">
          {p.index}
        </span>
      </div>

      {/* ── Body ── */}
      <div className="p-6 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight whitespace-pre-line">
            {p.title}
          </h3>
          <div className="flex flex-wrap gap-1 shrink-0">
            {p.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[9px] uppercase tracking-[0.08em] text-accent border border-accent/30 rounded-full px-2 py-1"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <p className="text-[13px] text-muted leading-relaxed mt-3">
          {p.desc}
        </p>
      </div>

      {/* ── Progress bar (bottom) ── */}
      <div className="px-6 pb-5 pt-2 border-t border-line mt-auto">
        {/* Header row: label + percentage */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            {/* Blinking status dot */}
            <motion.span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ background: cfg.color }}
              animate={
                p.status === "active"
                  ? { opacity: [1, 0.15, 1], scale: [1, 1.4, 1] }
                  : { opacity: 1 }
              }
              transition={
                p.status === "active"
                  ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
                  : {}
              }
            />
            <span
              className="font-mono text-[9px] uppercase tracking-[0.1em]"
              style={{ color: cfg.color }}
            >
              {cfg.label}
            </span>
          </div>
          <span className="font-mono text-[10px] text-muted">
            {p.progress}%
          </span>
        </div>

        {/* Track */}
        <div
          className="relative h-1 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.07)" }}
        >
          {/* Filled bar — animates in on mount */}
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ background: cfg.color }}
            initial={{ width: 0 }}
            whileInView={{ width: `${p.progress}%` }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1], delay: 0.15 }}
          />

          {/* Shimmering highlight on the filled part (active only) */}
          {p.status === "active" && (
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                width: `${p.progress}%`,
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 50%, transparent 100%)",
                backgroundSize: "200% 100%",
              }}
              animate={{ backgroundPosition: ["-200% 0", "400% 0"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          )}
        </div>
      </div>

      {/* Arrow button (hover reveal) */}
      <div className="absolute top-4 right-4 w-8 h-8 rounded-full border border-line-strong flex items-center justify-center text-muted group-hover:text-accent group-hover:border-accent transition-colors opacity-0 group-hover:opacity-100">
        <ArrowUpRight size={14} />
      </div>
    </div>
  );
}
