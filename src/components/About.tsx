"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Reveal from "./Reveal";
import { services, experiences, stats } from "@/data";


function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <span ref={ref} className="font-display text-5xl sm:text-6xl text-ink">
      {inView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {value}
        </motion.span>
      ) : (
        0
      )}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative border-b border-line">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-28">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-4">
            Who I Am
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-[1.1fr_1fr_0.9fr] gap-10 lg:gap-0">
          {/* col 1 - about + experience */}
          <div className="lg:pr-10 lg:border-r border-line">
            <Reveal direction="left">
              <h2 className="font-display text-4xl sm:text-5xl leading-[1.02] mb-6">
                Build with
                <br />
                purpose. Analyze
                <br />
                with <span className="text-accent">precision.</span>
              </h2>
            </Reveal>
            <Reveal direction="left" delay={0.1}>
              <p className="text-muted leading-relaxed text-[15px] max-w-md mb-10">
                I&apos;m a Full Stack Web Developer, Prompt Engineer, and Data
                Analyst. I like turning messy, real-world data and rough
                ideas into systems, dashboards, and AI-assisted tools that
                people can actually rely on.
              </p>
            </Reveal>

            <Reveal direction="left" delay={0.15}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-5">
                Experience
              </p>
            </Reveal>
            <div className="space-y-6">
              {experiences.map((exp, i) => (
                <Reveal key={exp.title} direction="left" delay={0.18 + i * 0.06}>
                  <div className="flex gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-2 mt-1 shrink-0 w-16">
                      {exp.year}
                    </span>
                    <div className="border-l border-line pl-4">
                      <h3 className="text-sm font-semibold text-ink mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-[13px] text-muted leading-relaxed">
                        {exp.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* col 2 - what i do */}
          <div className="lg:px-10 lg:border-r border-line py-10 lg:py-0">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-6">
                What I Do
              </p>
            </Reveal>
            <div className="space-y-6">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.06}>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 shrink-0 w-9 h-9 rounded-lg border border-line-strong flex items-center justify-center text-accent">
                      <s.icon size={16} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-ink mb-1">
                        {s.title}
                      </h3>
                      <p className="text-[13px] text-muted leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* col 3 - stats */}
          <div className="lg:pl-10 py-10 lg:py-0">
            <Reveal direction="right">
              <p className="text-ink text-lg leading-snug mb-8">
                I turn scattered data and ideas into{" "}
                <span className="text-accent">clear, reliable</span> systems.
              </p>
            </Reveal>
            <div className="space-y-7">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} direction="right" delay={i * 0.05}>
                  <div className={i < stats.length - 1 ? "border-b border-line pb-5" : ""}>
                    <Counter value={stat.value} suffix={stat.suffix} />
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mt-1">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}