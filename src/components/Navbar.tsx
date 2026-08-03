"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#certificates", label: "Certificates" },
  // { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6"
      >
        <motion.div
          animate={{
            marginTop: scrolled ? 14 : 0,
            width: scrolled ? "min(880px, 96%)" : "100%",
            borderRadius: scrolled ? 999 : 0,
            paddingLeft: scrolled ? 22 : 0,
            paddingRight: scrolled ? 10 : 0,
            paddingTop: scrolled ? 10 : 22,
            paddingBottom: scrolled ? 10 : 22,
            backgroundColor: scrolled
              ? "rgba(14,14,21,0.72)"
              : "rgba(14,14,21,0)",
            borderColor: scrolled ? "var(--line-strong)" : "rgba(0,0,0,0)",
            boxShadow: scrolled
              ? "0 8px 30px rgba(0,0,0,0.45)"
              : "0 0 0 rgba(0,0,0,0)",
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{ backdropFilter: scrolled ? "blur(16px)" : "none" }}
          className="flex items-center justify-between border max-w-[1200px] w-full"
        >
          <a
            href="#top"
            className="font-display text-xl tracking-wide text-ink flex items-center gap-2 shrink-0"
          >
            M<span className="text-accent">R</span>A
            <span className="hidden sm:inline text-[10px] font-mono font-normal tracking-[0.2em] text-muted ml-2">
              /PORTFOLIO
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 font-mono text-[12px] tracking-[0.08em] uppercase">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-muted hover:text-ink transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* <a
              href="https://github.com/MuhRijalulAwal"
              target="_blank"
              rel="noreferrer"
              className="hidden md:flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] border border-line-strong rounded-full px-4 py-2 text-ink hover:border-accent hover:text-accent transition-colors"
            >
              <FaGithub size={13} /> GitHub
            </a> */}
            <button
              onClick={() => setOpen(true)}
              className="md:hidden p-2 text-ink"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-bg/98 backdrop-blur-xl flex flex-col"
          >
            <div className="flex justify-between items-center px-6 py-6 border-b border-line">
              <span className="font-display text-lg">
                M
                <span className="text-accent">R</span>
                A
              </span>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col justify-center flex-1 px-8 gap-6">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="font-display text-4xl text-ink"
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
