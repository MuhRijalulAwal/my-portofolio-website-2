"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    n: "01",
    title: "Discover",
    desc: "Understand the branches, stakeholders, and the real problem behind the data request.",
  },
  {
    n: "02",
    title: "Design Schema",
    desc: "Map the data model — regions, targets, realizations — before writing a line of UI code.",
  },
  {
    n: "03",
    title: "Build",
    desc: "Clean, incremental development with services split by responsibility.",
  },
  {
    n: "04",
    title: "Test & Refine",
    desc: "Validate against real branch data, fix edge cases, tighten the scoring logic.",
  },
  {
    n: "05",
    title: "Deploy & Monitor",
    desc: "Ship it, document it, and keep it maintainable for the next person.",
  },
];

export default function Process() {
  const sectionRef   = useRef<HTMLDivElement>(null);
  const stepsRef     = useRef<(HTMLDivElement | null)[]>([]);
  const desktopDots  = useRef<(HTMLDivElement | null)[]>([]);
  const mobileDots   = useRef<(HTMLDivElement | null)[]>([]);
  const connectors   = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // ── Initial state: only step 0 visible ──────────────────────────────
    stepsRef.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, {
        opacity: i === 0 ? 1 : 0,
        y: i === 0 ? 0 : 60,
        position: "absolute",
        top: 0, left: 0, right: 0,
        pointerEvents: i === 0 ? "auto" : "none",
      });
    });

    // Helper: update dots
    const setDots = (refs: (HTMLDivElement | null)[], active: number) => {
      refs.forEach((dot, i) => {
        if (!dot) return;
        const on = i <= active;
        gsap.to(dot, { scale: i === active ? 1.5 : 1, duration: 0.3, ease: "back.out(2)" });
        gsap.to(dot, {
          backgroundColor: on ? "var(--color-accent, #3d5cff)" : "transparent",
          borderColor:     on ? "var(--color-accent, #3d5cff)" : "rgba(255,255,255,0.2)",
          duration: 0.3,
        });
      });
    };

    // Helper: update connector fills
    const setConnectors = (active: number) => {
      connectors.current.forEach((c, i) => {
        if (!c) return;
        gsap.to(c, { scaleY: i < active ? 1 : 0, duration: 0.4, ease: "power2.out" });
      });
    };

    // Initial dot/connector state
    setDots(desktopDots.current, 0);
    setDots(mobileDots.current, 0);
    setConnectors(0);

    let currentStep = -1;

    const animateToStep = (next: number, dir: number) => {
      if (next === currentStep) return;

      const prevEl = stepsRef.current[currentStep];
      const nextEl = stepsRef.current[next];

      if (prevEl) {
        gsap.to(prevEl, {
          opacity: 0,
          y: dir > 0 ? -55 : 75,
          duration: 0.38,
          ease: "power2.in",
          onComplete: () => gsap.set(prevEl, { pointerEvents: "none" }),
        });
      }
      if (nextEl) {
        gsap.fromTo(
          nextEl,
          { opacity: 0, y: dir > 0 ? 75 : -55 },
          { opacity: 1, y: 0, duration: 0.52, ease: "power3.out", pointerEvents: "auto" }
        );
      }

      setDots(desktopDots.current, next);
      setDots(mobileDots.current, next);
      setConnectors(next);

      currentStep = next;
    };

    // ── ScrollTrigger: tracks progress through the tall section ─────────
    //    NO pin here — CSS sticky handles the visual sticking
    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate(self) {
        const target = Math.min(
          Math.floor(self.progress * STEPS.length),
          STEPS.length - 1
        );
        animateToStep(target, self.direction);
      },
    });

    return () => st.kill();
  }, []);

  return (
    /*
     * The section is tall (5 × 100vh) to give scroll travel.
     * The inner panel uses CSS `position: sticky` so it stays in viewport
     * while the parent scrolls — no GSAP pin, no z-index conflicts.
     */
    <section
      id="process"
      ref={sectionRef}
      className="relative border-b border-line"
      style={{ height: `${STEPS.length * 100}vh` }}
    >
      {/* CSS sticky panel — stays in viewport as parent scrolls */}
      <div
        className="w-full flex flex-col justify-center overflow-hidden"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 w-full">

          {/* Header row */}
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                My Process
              </p>
            </Reveal>
            <Reveal direction="right">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                A clear process. Reliable results.
              </p>
            </Reveal>
          </div>

          {/* Main content */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start lg:items-center">

            {/* Step content — all stacked absolutely so they swap in/out */}
            <div className="relative flex-1 w-full" style={{ minHeight: "300px" }}>
              {STEPS.map((s, i) => (
                <div
                  key={s.n}
                  ref={(el) => { stepsRef.current[i] = el; }}
                >
                  {/* Giant ghost number */}
                  <span
                    aria-hidden
                    className="font-display block leading-none select-none mb-2"
                    style={{
                      fontSize: "clamp(6rem, 18vw, 13rem)",
                      color: "var(--color-accent, #3d5cff)",
                      opacity: 0.25,
                    }}
                  >
                    {s.n}
                  </span>

                  {/* Title */}
                  <h3
                    className="font-display uppercase tracking-[0.05em] -mt-4 mb-5"
                    style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
                  >
                    {s.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-muted leading-relaxed max-w-lg"
                    style={{ fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)" }}
                  >
                    {s.desc}
                  </p>

                  {/* Step counter badge */}
                  <div className="mt-8 inline-flex items-center gap-2">
                    <span
                      className="font-mono text-[11px] tracking-widest uppercase"
                      style={{ color: "var(--color-accent, #3d5cff)" }}
                    >
                      Step {s.n}
                    </span>
                    <span className="text-muted font-mono text-[11px]">
                      / {STEPS.length.toString().padStart(2, "0")}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop: vertical progress tracker */}
            <div className="hidden lg:flex flex-col items-center shrink-0">
              {STEPS.map((s, i) => (
                <div key={s.n} className="flex flex-col items-center">
                  {/* Dot */}
                  <div
                    ref={(el) => { desktopDots.current[i] = el; }}
                    className="w-3.5 h-3.5 rounded-full border-2"
                    style={{ background: "transparent", borderColor: "rgba(255,255,255,0.2)" }}
                  />
                  {/* Label */}
                  <span
                    className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted mt-2 mb-2 text-center"
                    style={{ maxWidth: "60px", lineHeight: 1.4 }}
                  >
                    {s.title}
                  </span>

                  {/* Connector track */}
                  {i < STEPS.length - 1 && (
                    <div
                      className="relative w-[1px] overflow-hidden"
                      style={{ height: "48px", background: "rgba(255,255,255,0.08)" }}
                    >
                      <div
                        ref={(el) => { connectors.current[i] = el; }}
                        className="absolute inset-0 origin-top"
                        style={{
                          background: "var(--color-accent, #3d5cff)",
                          transform: "scaleY(0)",
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: horizontal dots */}
          <div className="flex lg:hidden items-center justify-center gap-4 mt-10">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                ref={(el) => { mobileDots.current[i] = el; }}
                className="w-2.5 h-2.5 rounded-full border-2"
                style={{ background: "transparent", borderColor: "rgba(255,255,255,0.2)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
