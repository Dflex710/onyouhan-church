"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.28,
    },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: "easeOut" },
  },
};

const buttonVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export function HeroContent() {
  return (
    <motion.div
      className="relative mx-auto -mt-7 max-w-4xl text-white"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.p
        className="text-sm font-semibold tracking-[0.34em] text-white/92"
        variants={textVariants}
      >
        기독교대한성결교회
      </motion.p>

      <motion.h1
        className="mt-7 text-[3.6rem] leading-tight font-bold tracking-[-0.01em] text-white sm:text-[4.5rem] md:text-[5.4rem] lg:text-[7.2rem]"
        variants={textVariants}
      >
        온유한 교회
      </motion.h1>

      <motion.p
        className="mx-auto mt-10 max-w-2xl text-xl leading-[1.85] font-semibold text-white/88 sm:text-2xl md:text-3xl"
        variants={textVariants}
      >
        모든 세대가 함께 예배하며
        <br />
        믿음 안에서 함께 성장하는 공동체
      </motion.p>

      <motion.div
        className="mt-16 flex justify-center"
        variants={buttonVariants}
      >
        <motion.div
          className="rounded-full"
          initial={{ boxShadow: "0 12px 30px rgba(22,113,199,0.34)" }}
          whileHover={{
            y: -4,
            boxShadow: "0 20px 44px rgba(22,113,199,0.46)",
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button
            asChild
            size="lg"
            className="h-16 rounded-full px-11 text-base"
          >
            <Link href="#worship">
              예배 안내
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
