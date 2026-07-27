"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Asset } from "@/data/assets";

export function ParallaxBackdrop({
  asset,
  priority = false,
  className = "",
}: {
  asset: Asset;
  priority?: boolean;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <motion.div ref={root} className={`scene-backdrop-parallax ${className}`} style={{ y: reduced ? 0 : y }} aria-hidden="true">
      <Image src={asset.src} alt="" fill priority={priority} sizes="100vw" />
    </motion.div>
  );
}
