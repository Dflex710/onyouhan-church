"use client";

import { motion } from "framer-motion";
import { BookOpen, Heart, Music } from "lucide-react";
import { Reveal } from "@/components/common/reveal";
import { nextGenerationKeywords } from "@/lib/site-data";

const icons = [BookOpen, Music, Heart];

export function NextGenerationContent() {
  return (
    <div>
      <Reveal>
        <p className="text-primary text-sm font-bold tracking-[0.24em]">
          NEXT GENERATION
        </p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          믿음 안에서 함께 자라는 다음세대
        </h2>
        <p className="text-muted-foreground mt-5 leading-8">
          온유한 교회는 아이들이 하나님의 사랑을 배우고,
          <br />
          즐겁게 예배하며 믿음 안에서 함께 성장하도록 돕고 있습니다.
        </p>
      </Reveal>

      <ul className="mt-10 flex gap-4">
        {nextGenerationKeywords.map((keyword, index) => {
          const Icon = icons[index];

          return (
            <Reveal key={keyword} delay={0.08 + index * 0.08}>
              <motion.li
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="ring-border flex flex-col items-center gap-3 rounded-lg bg-white px-6 py-5 shadow-sm ring-1"
              >
                <div className="bg-muted text-primary flex h-14 w-14 items-center justify-center rounded-full">
                  <Icon size={26} aria-hidden="true" />
                </div>
                <p className="font-bold">{keyword}</p>
              </motion.li>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
