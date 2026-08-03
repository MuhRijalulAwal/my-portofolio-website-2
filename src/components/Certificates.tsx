"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Award, X, ZoomIn } from "lucide-react";
import { certificates } from "@/data";
import type { CertificateItem } from "@/data";

const ITEMS_PER_PAGE = 3;

/* ─── Lightbox ─────────────────────────────────────────────────────────────── */
function Lightbox({
  cert,
  onClose,
}: {
  cert: CertificateItem;
  onClose: () => void;
}) {
  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    // Prevent body scroll while open
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        key="lightbox-backdrop"
        id="cert-lightbox-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
        style={{ background: "rgba(5,5,10,0.92)", backdropFilter: "blur(18px)" }}
        onClick={onClose}
      >
        {/* Panel — stops click propagation so clicking the image itself doesn't close */}
        <motion.div
          key="lightbox-panel"
          initial={{ opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 16 }}
          transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
          className="relative flex flex-col items-center gap-4 max-w-5xl w-full"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            id="cert-lightbox-close"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full border border-white/20 bg-[#0e0e18]/90 backdrop-blur-sm flex items-center justify-center text-white/60 hover:text-white hover:border-[#2D5BFF]/60 transition-colors"
          >
            <X size={16} />
          </button>

          {/* Image container — natural aspect ratio, max height capped */}
          <div
            className="relative w-full rounded-xl overflow-hidden border border-white/[0.1]"
            style={{ maxHeight: "82vh" }}
          >
            {/* Use a regular <img> so the browser renders at the file's native resolution */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cert.image}
              alt={cert.title}
              className="w-full h-auto block"
              style={{ maxHeight: "82vh", objectFit: "contain" }}
            />
          </div>

          {/* Caption */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center">
            <span className="font-bold text-white text-[14px] leading-snug">
              {cert.title}
            </span>
            <span
              className="hidden sm:block w-px h-4 shrink-0"
              style={{ background: "rgba(255,255,255,0.2)" }}
            />
            <span className="font-mono text-[11px] text-[#2D5BFF]">
              {cert.issuer}
            </span>
            <span
              className="hidden sm:block w-px h-4 shrink-0"
              style={{ background: "rgba(255,255,255,0.2)" }}
            />
            <span className="font-mono text-[11px] text-white/40">
              {cert.date}
            </span>
          </div>

          {/* Hint */}
          <p className="font-mono text-[10px] text-white/20 uppercase tracking-[0.12em]">
            Klik di luar gambar atau tekan Esc untuk menutup
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Certificate Card ─────────────────────────────────────────────────────── */
function CertificateCard({
  cert,
  index,
  onOpen,
}: {
  cert: CertificateItem;
  index: number;
  onOpen: (cert: CertificateItem) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{
        opacity: { duration: 0.4, delay: index * 0.08 },
        y: { duration: 0.5, delay: index * 0.08, ease: [0.25, 1, 0.5, 1] },
      }}
      className="group relative rounded-2xl border border-white/[0.08] overflow-hidden bg-[#0e0e15] hover:border-[#2D5BFF]/50 transition-colors duration-500 flex flex-col"
      style={{ boxShadow: "0 0 0 0 rgba(45,91,255,0)" }}
      whileHover={{
        boxShadow:
          "0 8px 40px -12px rgba(45,91,255,0.2), 0 0 0 1px rgba(45,91,255,0.1)",
        y: -4,
      }}
    >
      {/* ── Certificate image (clickable) ── */}
      <button
        id={`cert-card-img-${cert.id}`}
        onClick={() => onOpen(cert)}
        aria-label={`View full certificate: ${cert.title}`}
        className="relative overflow-hidden bg-[#101018] shrink-0 w-full cursor-zoom-in text-left"
        style={{ paddingBottom: "64%" }}
      >
        <Image
          src={cert.image}
          alt={cert.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          priority={false}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#08080c]/20 group-hover:bg-[#08080c]/40 transition-colors duration-500" />

        {/* Zoom-in hint (hover reveal) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-1.5 bg-[#08080c]/70 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5">
            <ZoomIn size={12} className="text-white/80" />
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/70">
              Lihat Full
            </span>
          </div>
        </div>

        {/* Award icon badge */}
        <div className="absolute top-3 left-3 w-7 h-7 rounded-full border border-white/[0.12] bg-[#08080c]/70 backdrop-blur-sm flex items-center justify-center z-10">
          <Award size={13} className="text-[#2D5BFF]" />
        </div>

        {/* Credential link */}
        {cert.credential && (
          <a
            href={cert.credential}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="absolute top-3 right-3 w-8 h-8 rounded-full border border-white/20 bg-[#08080c]/60 backdrop-blur-sm flex items-center justify-center text-white/50 hover:text-[#2D5BFF] hover:border-[#2D5BFF]/60 transition-colors opacity-0 group-hover:opacity-100 duration-300 z-10"
            title="Verify Credential"
          >
            <ArrowUpRight size={14} />
          </a>
        )}
      </button>

      {/* ── Body ── */}
      <div className="p-5 flex-1 flex flex-col gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/[0.35]">
          {cert.date}
        </span>
        <h3 className="text-[15px] font-bold text-white leading-snug">
          {cert.title}
        </h3>
        <p className="text-[12px] text-[#2D5BFF] font-mono">{cert.issuer}</p>
      </div>

      {/* Bottom accent line (hover) */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#2D5BFF]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}

/* ─── Pagination Dots ──────────────────────────────────────────────────────── */
function PaginationDots({
  total,
  current,
  onChange,
}: {
  total: number;
  current: number;
  onChange: (i: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          id={`cert-page-dot-${i}`}
          onClick={() => onChange(i)}
          aria-label={`Go to page ${i + 1}`}
          className="transition-all duration-300"
        >
          <span
            className={`block rounded-full transition-all duration-300 ${
              i === current
                ? "w-6 h-2 bg-[#2D5BFF]"
                : "w-2 h-2 bg-white/20 hover:bg-white/40"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

/* ─── Main Section ─────────────────────────────────────────────────────────── */
export default function Certificates() {
  const [page, setPage] = useState(0);
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const totalPages = Math.ceil(certificates.length / ITEMS_PER_PAGE);
  const pageCerts = certificates.slice(
    page * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  function goTo(next: number) {
    setPage(next);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const openLightbox = useCallback((cert: CertificateItem) => {
    setLightboxCert(cert);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxCert(null);
  }, []);

  return (
    <>
      {/* ── Lightbox portal ── */}
      {lightboxCert && (
        <Lightbox cert={lightboxCert} onClose={closeLightbox} />
      )}

      <section
        id="certificates"
        ref={sectionRef}
        className="relative border-b border-white/[0.08] overflow-hidden"
        style={{ background: "#07070B" }}
      >
        {/* Ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 30% 55%, rgba(45,91,255,0.055) 0%, transparent 70%)",
          }}
        />

        <div
          className="mx-auto px-5 sm:px-8 lg:px-20 py-24 sm:py-28 lg:py-[140px]"
          style={{ maxWidth: 1440 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10">
            {/* ─ Left column ─ */}
            <div className="lg:col-span-4">
              <motion.p
                className="font-mono text-xs uppercase tracking-[0.18em] mb-6"
                style={{ color: "#2D5BFF" }}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                Certificates &amp; Credentials
              </motion.p>

              <motion.h2
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[0.95] mb-6"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.08 }}
              >
                Proof of
                <br />
                learning
                <br />
                &amp;{" "}
                <span style={{ color: "#2D5BFF" }}>growth.</span>
              </motion.h2>

              <motion.p
                className="text-[15px] leading-relaxed mb-10 max-w-[380px]"
                style={{ color: "rgba(255,255,255,0.65)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.16 }}
              >
                A collection of certifications and recognitions earned through
                courses, internships, and academic work.
              </motion.p>

              {/* Pagination controls */}
              <motion.div
                className="flex flex-col gap-6"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.28 }}
              >
                <div className="flex items-center gap-3">
                  <button
                    id="cert-prev-btn"
                    onClick={() => goTo(page - 1)}
                    disabled={page === 0}
                    aria-label="Previous page"
                    className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] border rounded-full px-4 py-2 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{
                      borderColor:
                        page === 0
                          ? "rgba(255,255,255,0.1)"
                          : "rgba(45,91,255,0.5)",
                      color: page === 0 ? "rgba(255,255,255,0.3)" : "#2D5BFF",
                    }}
                  >
                    <ChevronLeft size={13} />
                    Prev
                  </button>
                  <button
                    id="cert-next-btn"
                    onClick={() => goTo(page + 1)}
                    disabled={page === totalPages - 1}
                    aria-label="Next page"
                    className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] border rounded-full px-4 py-2 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{
                      borderColor:
                        page === totalPages - 1
                          ? "rgba(255,255,255,0.1)"
                          : "rgba(45,91,255,0.5)",
                      color:
                        page === totalPages - 1
                          ? "rgba(255,255,255,0.3)"
                          : "#2D5BFF",
                    }}
                  >
                    Next
                    <ChevronRight size={13} />
                  </button>
                </div>

                <PaginationDots
                  total={totalPages}
                  current={page}
                  onChange={goTo}
                />

                <p
                  className="font-mono text-[11px]"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  {page + 1} / {totalPages}
                </p>
              </motion.div>
            </div>

            {/* ─ Right column: Certificate cards ─ */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={page}
                  className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {pageCerts.map((cert, i) => (
                    <CertificateCard
                      key={cert.id}
                      cert={cert}
                      index={i}
                      onOpen={openLightbox}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
