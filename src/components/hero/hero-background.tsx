"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function HeroBackground() {
  return (
    <motion.div
      className="absolute inset-0 -z-10"
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: "easeOut" }}
      aria-hidden="true"
    >
      <Image
        src="/images/church-hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[44%_32%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,20,32,0.18)_0%,rgba(10,20,32,0.14)_42%,rgba(10,20,32,0.3)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,136,229,0.07)_0%,rgba(30,136,229,0.02)_38%,rgba(0,0,0,0.09)_100%)]" />
    </motion.div>
  );
}
