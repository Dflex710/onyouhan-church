"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export function ScrollIndicator() {
  return (
    <motion.div
      className="absolute inset-x-0 bottom-7 z-10 flex justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
    >
      <Link
        href="#welcome"
        className="group flex flex-col items-center gap-2 text-white/78 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:outline-none"
        aria-label="새가족 안내 섹션으로 이동"
      >
        <span className="text-xs font-semibold tracking-[0.24em]">SCROLL</span>
        <motion.span
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/45 bg-white/8 backdrop-blur"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={22} aria-hidden="true" />
        </motion.span>
      </Link>
    </motion.div>
  );
}
