"use client";

import { Mail, Globe, MapPin } from "lucide-react";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import Reveal from "./Reveal";
import { personal } from "@/data";

export default function Contact() {
  return (
    <section id="contact" className="relative">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-28">
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-14 items-end">
          <div>
            <Reveal>
              <h2 className="font-display text-[13vw] sm:text-6xl lg:text-7xl leading-[0.95] mb-6">
                Let&apos;s build
                <br />
                <span className="text-accent">something</span>
                <br />
                extraordinary.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-muted text-sm font-mono uppercase tracking-[0.1em]">
                I&apos;m ready when you are.
              </p>
            </Reveal>
          </div>

          <div className="space-y-8">
            <Reveal direction="right">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-4">
                  Get In Touch
                </p>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-3 text-ink">
                    <Mail size={15} className="text-muted" />
                    <a
                      href={`mailto:${personal.email}`}
                      className="hover:text-accent transition-colors"
                    >
                      Gmail
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-ink">
                    <FaWhatsapp size={15} className="text-muted" />
                    <a
                      href={personal.whatsapp.url}
                      className="hover:text-accent transition-colors"
                    >
                      Whatsapp
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-ink">
                    <MapPin size={15} className="text-muted" />
                    {personal.location.display}
                  </li>
                  <li className="flex items-center gap-3 text-ink">
                    <FaGithub size={15} className="text-muted" />
                    <a
                      href={personal.github.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-accent transition-colors"
                    >
                      GitHub
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-ink">
                    <Globe size={15} className="text-muted" />
                    <a
                      href={personal.website.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-accent transition-colors"
                    >
                      My Startup
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.15}>
              <div className="rounded-2xl border border-line-strong p-5 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-accent pulse-dot" />
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
                  Currently available for freelance &amp; full-time work
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-2">
          <span>{personal.copyright}</span>
          <span>{personal.footerNote}</span>
        </div>
      </div>
    </section>
  );
}
