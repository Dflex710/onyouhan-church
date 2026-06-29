"use client";

import { motion } from "framer-motion";
import type { ChurchNews } from "@/types/site";

type ChurchNewsCardProps = {
  news: ChurchNews;
};

export function ChurchNewsCard({ news }: ChurchNewsCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="ring-border h-full rounded-lg bg-white p-6 shadow-sm ring-1"
    >
      <p className="text-muted-foreground text-sm">{news.date}</p>
      <h3 className="mt-3 text-xl font-bold">{news.title}</h3>
      <p className="text-muted-foreground mt-3 leading-7">
        {news.description}
      </p>
    </motion.article>
  );
}
