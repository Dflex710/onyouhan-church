"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { churchInfo } from "@/lib/site-data";

function YouTubeIcon({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="7" fill="#FF0000" />
      <path
        d="M23.54 11.82a2.18 2.18 0 0 0-1.54-1.54C20.76 10 16 10 16 10s-4.76 0-6 .28a2.18 2.18 0 0 0-1.54 1.54C8.18 13.06 8.18 16 8.18 16s0 2.94.28 4.18a2.18 2.18 0 0 0 1.54 1.54C11.24 22 16 22 16 22s4.76 0 6-.28a2.18 2.18 0 0 0 1.54-1.54c.28-1.24.28-4.18.28-4.18s0-2.94-.28-4.18Z"
        fill="white"
      />
      <path d="M14 19l5-3-5-3v6Z" fill="#FF0000" />
    </svg>
  );
}

function NaverBlogIcon({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="7" fill="#03C75A" />
      <path
        d="M17.2 16.28 13.56 10H10v12h4.8v-6.28L18.44 22H22V10h-4.8v6.28Z"
        fill="white"
      />
    </svg>
  );
}

const socialLinks = [
  {
    label: "온유한교회 유튜브",
    href: churchInfo.youtubeUrl,
    Icon: YouTubeIcon,
  },
  {
    label: "온유한교회 네이버 블로그",
    href: churchInfo.blogUrl,
    Icon: NaverBlogIcon,
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-[#0a1420]">
      <div className="container-1280 py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          {/* Col 1: Logo + name + denomination + SNS */}
          <div className="flex flex-col items-center gap-2.5 text-center md:-mt-[50px] md:items-start md:text-left">
            <Image
              src="/images/logo.png"
              alt=""
              width={125}
              height={160}
              className="h-10 w-auto object-contain brightness-0 invert"
            />
            <p className="mt-0.5 text-xl font-bold text-white">
              {churchInfo.name}
            </p>
            <p className="text-sm text-white/55">{churchInfo.denomination}</p>
            <div className="mt-3 flex items-center gap-4">
              {socialLinks.map(({ label, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, opacity: 0.8 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="opacity-95"
                >
                  <Icon size={32} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Col 2: Contact */}
          <div className="space-y-2 text-center text-sm text-white/55 md:text-left">
            <p className="font-semibold text-white/80">연락처</p>
            <p>{churchInfo.address}</p>
            <p>{churchInfo.phone}</p>
            <p>{churchInfo.email}</p>
          </div>

          {/* Col 3: Offering */}
          <div className="space-y-2 text-center text-sm text-white/55 md:text-left">
            <p className="font-semibold text-white/80">헌금 안내</p>
            <p>
              {churchInfo.bank.name} {churchInfo.bank.account}
            </p>
            <p>예금주: {churchInfo.name}</p>
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/35">
          Copyright © 2026 {churchInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
