import Link from "next/link";
import { navItems } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t bg-[#0a1420]">
      <div className="container-1280 py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xl font-bold text-white">온유한 교회</p>
            <p className="mt-3 text-sm leading-6 text-white/72">
              하나님의 사랑으로 함께 예배하고 함께 성장하는 공동체
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/72">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="mt-10 border-t border-white/12 pt-6 text-xs text-white/48">
          Copyright © 2026 온유한 교회. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
