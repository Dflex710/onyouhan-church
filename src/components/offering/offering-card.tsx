"use client";

import { motion } from "framer-motion";
import type { OfferingCard as OfferingCardType } from "@/types/site";

type OfferingCardProps = {
  card: OfferingCardType;
};

export function OfferingCard({ card }: OfferingCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="ring-border hover:ring-primary/35 h-full rounded-lg bg-white p-7 shadow-sm ring-1 transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(20,30,45,0.12)]"
    >
      <h3 className="text-xl font-bold">{card.title}</h3>
      <p className="text-muted-foreground mt-3 leading-7 whitespace-pre-line">
        {card.description}
      </p>
      {card.items ? (
        <ul className="text-muted-foreground mt-3 space-y-1.5 leading-7">
          {card.items.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="bg-primary inline-block h-1.5 w-1.5 shrink-0 rounded-full" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </motion.article>
  );
}
