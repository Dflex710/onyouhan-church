"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/common/reveal";
import { worshipSchedules } from "@/lib/site-data";

export function WorshipContent() {
  return (
    <div>
      <Reveal>
        <p className="text-primary text-sm font-bold tracking-[0.24em]">
          WORSHIP
        </p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          하나님을 함께 예배하는 기쁨
        </h2>
        <p className="text-muted-foreground mt-5 leading-8">
          하나님을 예배하는 가장 소중한 시간,
          <br />
          온유한 교회는 모든 세대가 함께 하나님을 예배하며
          <br />
          말씀 안에서 함께 성장하는 공동체입니다.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {worshipSchedules.map((schedule, index) => (
          <Reveal key={schedule.title} delay={0.08 + index * 0.08}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="ring-border h-full rounded-lg bg-white p-5 shadow-sm ring-1"
            >
              <p className="font-bold">{schedule.title}</p>
              <p className="text-muted-foreground mt-2 text-sm font-semibold">
                {schedule.time}
              </p>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                {schedule.description}
              </p>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
