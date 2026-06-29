"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function WorshipImage() {
  return (
    <motion.div
      className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(20,30,45,0.12)] md:aspect-auto md:h-full md:min-h-[520px]"
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <Image
        src="/images/worship-service.jpg"
        alt="온유한 교회 성도들이 함께 예배하는 모습"
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
      />
    </motion.div>
  );
}
