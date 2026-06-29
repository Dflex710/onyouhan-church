"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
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
    transition: { duration: 0.55, delay: 0.18, ease: "easeOut" },
  },
};

export function HeroContent() {
  return (
    <motion.div
      className="mx-auto max-w-4xl text-white"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.p
        className="text-sm font-semibold tracking-[0.32em] text-white/84 sm:text-base"
        variants={textVariants}
      >
        하나님의 사랑으로
      </motion.p>

      <motion.h1
        className="mt-7 text-[3.6rem] leading-tight font-bold text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.32)] sm:text-[4.5rem] md:text-[5.4rem] lg:text-[7.2rem]"
        variants={textVariants}
      >
        온유한 교회
      </motion.h1>

      <motion.p
        className="mx-auto mt-10 max-w-2xl text-xl leading-relaxed font-medium text-white/88 sm:text-2xl md:text-3xl"
        variants={textVariants}
      >
        모든 세대가 함께 예배하고
        <br />
        함께 믿음 안에서 성장하는 공동체
      </motion.p>

      <motion.div
        className="mt-16 flex justify-center"
        variants={buttonVariants}
      >
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <Button
            asChild
            size="lg"
            className="h-14 rounded-full px-10 text-base shadow-[0_12px_30px_rgba(30,136,229,0.34)]"
          >
            <Link href="#worship">예배 안내</Link>
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
