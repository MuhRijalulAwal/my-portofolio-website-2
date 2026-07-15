"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import { personal } from "@/data";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBig = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yBigAlt = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const yPanel = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] pt-32 pb-16 px-5 sm:px-8 lg:px-12 flex flex-col justify-between overflow-hidden border-b border-line"
    >
      <div className="absolute inset-0 grid-noise opacity-40 pointer-events-none" />
      <div className="absolute -top-40 right-[-10%] w-[560px] h-[560px] rounded-full bg-accent/10 blur-[140px] pointer-events-none" />

      {/* eyebrow row */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative z-10 flex flex-wrap items-start justify-between gap-4 font-mono text-[11px] tracking-[0.12em] uppercase text-muted max-w-[1400px] mx-auto w-full"
      >
        <span className="max-w-[220px] leading-relaxed">
          {personal.role}
        </span>
        <span className="text-center max-w-[220px] leading-relaxed">
          Based in
          <br />
          <span className="text-accent">{personal.location.short}</span>
        </span>
        <span className="text-right max-w-[220px] leading-relaxed">
          Available for
          <br />
          <span className="text-accent">{personal.availableFor}</span>
        </span>
      </motion.div>

      {/* headline */}
      <div className="relative max-w-[1400px] mx-auto w-full mt-10 lg:mt-6">
        {/* Image: mobile → in front of BUILD SYSTEMS (z-12) but behind card (z-20)
                  desktop → behind BUILD SYSTEMS text (z-5) */}
        <motion.div
          style={{ y: yImage, scale: scaleImage }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
          className="absolute z-[12] lg:z-[5] inset-0 flex items-center justify-center pointer-events-none"
        >
          <div
            className="relative"
            style={{ perspective: "1000px" }}
          >
            <div
              style={{
                transform: "rotateX(8deg) rotateY(-6deg)",
                transformStyle: "preserve-3d",
              }}
            >
              <Image
                src="/images/me1-nobg.png"
                alt="Rijal - Hero Portrait"
                width={480}
                height={580}
                priority
                className="w-[280px] sm:w-[340px] lg:w-[420px] h-auto object-contain"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 10%, black 80%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, black 10%, black 80%, transparent 100%)",
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* No z on the flex wrapper — let each child control its own stacking */}
        <div className="flex flex-col lg:flex-row lg:items-end gap-10 lg:gap-6 relative">
          {/* h1: mobile z-8 (behind image z-12), desktop z-10 (in front of image z-5) */}
          <motion.h1
            style={{ opacity }}
            className="relative z-[8] lg:z-[10] font-display leading-[0.82] tracking-tight select-none flex-1"
          >
            <motion.span
              style={{ y: yBig }}
              className="block text-outline text-[19vw] sm:text-[15vw] lg:text-[8.6vw]"
            >
              PORTO
            </motion.span>
            <motion.span
              style={{ y: yBigAlt }}
              className="block text-accent text-[19vw] sm:text-[15vw] lg:text-[8.6vw] -mt-[1vw]"
            >
              FOLIO
            </motion.span>
          </motion.h1>

          {/* Card: always z-20 — always above image and text on all breakpoints */}
          <motion.div
            style={{ y: yPanel }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="relative z-[20] w-full lg:w-[300px] shrink-0 lg:pb-3"
          >
            <div className="rounded-2xl border border-line bg-panel/60 backdrop-blur-sm p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1">
                Hello, I&apos;m
              </p>
              <h2 className="font-display text-3xl mb-2">
                {personal.nickname}<span className="blink text-accent">_</span>
              </h2>
              <span className="block w-10 h-[3px] bg-accent mb-4" />
              <p className="text-sm text-muted leading-relaxed mb-5">
                {personal.tagline}
              </p>
              {/* <a
                href="#contact"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-accent hover:gap-3 transition-all"
              >
                Let&apos;s build something great
                <ArrowUpRight size={14} />
              </a> */}
            </div>
          </motion.div>
        </div>
      </div>

      {/* bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="relative z-10 max-w-[1400px] mx-auto w-full mt-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted-2"
      >
        <span>© 2026 {personal.name} — All Systems Operational</span>
        <div className="flex items-center gap-4">
          <a
            href={personal.company.url}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition-colors flex items-center gap-1"
          >
            <Globe size={12} /> My Startup
          </a>
          {/* <a
            href={personal.github.url}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition-colors flex items-center gap-1"
          >
            <FaGithub size={12} /> GitHub
          </a> */}
        </div>
      </motion.div>
    </section>
  );
}
