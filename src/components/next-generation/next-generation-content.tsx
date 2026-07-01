"use client";

import { motion } from "framer-motion";
import { BookOpen, Music, Users } from "lucide-react";
import { Reveal } from "@/components/common/reveal";
import { nextGenerationCards } from "@/lib/site-data";

const icons = [BookOpen, Music, Users];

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
          온유한 교회는 아이들이 하나님을 만나고,
          <br />
          즐겁게 예배하며 말씀 안에서 성장하도록
          <br />
          함께하고 있습니다.
        </p>
        <p className="text-muted-foreground mt-4 leading-8">
          아이들은 교회의 미래가 아니라,
          <br />
          오늘 함께 예배하는 소중한 공동체입니다.
        </p>
      </Reveal>

      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {nextGenerationCards.map((card, index) => {
          const Icon = icons[index];

          return (
            <Reveal key={card.title} delay={0.08 + index * 0.08}>
              <motion.li
                whileHover={{ y: -3 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="ring-border hover:shadow-md flex h-full flex-col items-center gap-3 rounded-lg bg-white px-6 py-8 text-center shadow-sm ring-1 transition-shadow duration-300"
              >
                <div className="bg-muted text-primary flex h-16 w-16 items-center justify-center rounded-full">
                  <Icon size={30} aria-hidden="true" />
                </div>
                <p className="font-bold">{card.title}</p>
                <p className="text-muted-foreground text-sm leading-6">
                  {card.description}
                </p>
              </motion.li>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
