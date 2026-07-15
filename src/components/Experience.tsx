"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experienceTimeline } from "@/data";
import type { ExperienceItem, ExperienceStatus } from "@/data";

/* ─── Status badge config ──────────────────────────────────────────────── */
const STATUS_STYLE: Record<ExperienceStatus, string> = {
  Current: "bg-[#2D5BFF] text-white",
  Completed: "bg-[#2D5BFF]/20 text-[#4C6FFF] border border-[#2D5BFF]/30",
  Internship: "bg-[#2D5BFF]/15 text-[#4C6FFF] border border-[#2D5BFF]/25",
  Freelance: "bg-[#2D5BFF]/15 text-[#4C6FFF] border border-[#2D5BFF]/25",
};

/* ─── Timeline Dot ─────────────────────────────────────────────────────── */
function TimelineDot({ active, index }: { active: boolean; index: number }) {
  return (
    <motion.div
      className="relative flex items-center justify-center"
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: 0.2 + index * 0.12, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
    >
      {/* Glow ring — only for "Current" */}
      {active && (
        <motion.div
          className="absolute w-6 h-6 rounded-full"
          style={{ background: "rgba(45,91,255,0.25)" }}
          animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <div
        className="w-2.5 h-2.5 rounded-full relative z-10"
        style={{
          background: "#2D5BFF",
          boxShadow: active
            ? "0 0 12px 4px rgba(45,91,255,0.5)"
            : "0 0 6px 2px rgba(45,91,255,0.2)",
        }}
      />
    </motion.div>
  );
}

/* ─── Experience Card ──────────────────────────────────────────────────── */
function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  return (
    <motion.div
      className="group rounded-xl border border-white/[0.08] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#2D5BFF]/50"
      style={{ background: "transparent" }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: 0.15 + index * 0.12, duration: 0.65, ease: [0.25, 1, 0.5, 1] }}
      whileHover={{
        boxShadow: "0 8px 40px -12px rgba(45,91,255,0.15), 0 0 0 1px rgba(45,91,255,0.1)",
      }}
    >
      {/* Year */}
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/[0.35]">
        {item.year}
      </span>

      {/* Company */}
      <h3 className="text-xl font-bold text-white mt-3 mb-1 leading-snug">
        {item.company}
      </h3>

      {/* Role */}
      <p className="text-base text-[#2D5BFF] mb-4">{item.role}</p>

      {/* Description */}
      <p className="text-sm text-white/[0.65] leading-[170%] mb-5">
        {item.description}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mb-5">
        {item.technologies.map((tech) => (
          <span
            key={tech}
            className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/[0.55] border border-white/[0.1] rounded-full px-3 py-1.5 transition-colors duration-300 hover:bg-[#2D5BFF] hover:text-white hover:border-[#2D5BFF]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Status */}
      <span
        className={`inline-block font-mono text-[10px] uppercase tracking-[0.1em] rounded-full px-3 py-1 ${STATUS_STYLE[item.status]}`}
      >
        {item.status}
      </span>
    </motion.div>
  );
}

/* ─── Main Experience Section ──────────────────────────────────────────── */
export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-b border-white/[0.08] overflow-hidden"
      style={{ background: "#07070B" }}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 70% 50%, rgba(45,91,255,0.06) 0%, transparent 70%)",
        }}
      />

      <div
        className="mx-auto px-5 sm:px-8 lg:px-20 py-24 sm:py-28 lg:py-[140px]"
        style={{ maxWidth: 1440 }}
      >
        {/* ── Desktop: 2-column grid ───────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10">
          {/* ─ Left column ─ */}
          <div className="lg:col-span-4">
            {/* Section label */}
            <motion.p
              className="font-mono text-xs uppercase tracking-[0.18em] mb-6"
              style={{ color: "#2D5BFF" }}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              My Experience
            </motion.p>

            {/* Heading */}
            <motion.h2
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[0.95] mb-6"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              Build solutions
              <br />
              through
              <br />
              real-world
              <br />
              <span style={{ color: "#2D5BFF" }}>experience.</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              className="text-[15px] leading-relaxed mb-8 max-w-[420px]"
              style={{ color: "rgba(255,255,255,0.65)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              Every role shaped how I think about systems, users, and data.
              Here&apos;s the path that brought me here.
            </motion.p>

            {/* CTA */}
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="group/cta inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-300 hover:text-[#4C6FFF]"
              style={{ color: "#2D5BFF" }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.24 }}
            >
              {/* <span className="relative">
                View Resume
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#4C6FFF] transition-all duration-300 group-hover/cta:w-full" />
              </span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover/cta:translate-x-1"
              /> */}
            </motion.a>
          </div>

          {/* ─ Right column: Timeline + Cards ─ */}
          <div className="lg:col-span-8">
            <div className="relative">
              {/* Vertical timeline line */}
              <motion.div
                className="absolute left-[5px] top-3 bottom-3 w-px hidden sm:block"
                style={{ background: "rgba(255,255,255,0.12)" }}
                initial={{ scaleY: 0, transformOrigin: "top" }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.3 }}
              />

              {/* Cards */}
              <div className="space-y-8">
                {experienceTimeline.map((item, i) => (
                  <div key={item.company + item.year} className="flex gap-6 sm:gap-8">
                    {/* Timeline dot — hidden on very small screens */}
                    <div className="hidden sm:flex flex-col items-center shrink-0 pt-8">
                      <TimelineDot active={item.status === "Current"} index={i} />
                    </div>

                    {/* Card */}
                    <div className="flex-1 min-w-0">
                      <ExperienceCard item={item} index={i} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
