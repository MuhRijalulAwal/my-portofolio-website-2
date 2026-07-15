"use client";

import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
  distance?: number;
  delay?: number;
};

/**
 * Wraps content so it animates continuously as it scrolls through the
 * viewport — not just a one-shot trigger. Progress is derived from the
 * element's position relative to the viewport, so the motion tracks the
 * user's actual scroll speed and direction.
 */
export default function Reveal({
  children,
  className = "",
  direction = "up",
  distance = 48,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "start 45%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const yUp = useTransform(scrollYProgress, [0, 1], [distance, 0]);
  const xLeft = useTransform(scrollYProgress, [0, 1], [-distance, 0]);
  const xRight = useTransform(scrollYProgress, [0, 1], [distance, 0]);

  const style =
    direction === "up"
      ? { opacity, y: yUp }
      : direction === "left"
        ? { opacity, x: xLeft }
        : direction === "right"
          ? { opacity, x: xRight }
          : { opacity };

  return (
    <motion.div
      ref={ref}
      style={style}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
