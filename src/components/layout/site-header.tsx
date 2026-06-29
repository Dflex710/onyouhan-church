"use client";

import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { navItems } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const focusableSelector =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useLockBodyScroll(open);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setScrolled(latest > 12);
    });
  }, [scrollY]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousActiveElement = document.activeElement as HTMLElement | null;
    const focusableElements =
      overlayRef.current?.querySelectorAll<HTMLElement>(focusableSelector);
    focusableElements?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !focusableElements?.length) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }

      if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [open]);

  const solidHeader = scrolled || open;

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-300",
          solidHeader
            ? "border-border/70 bg-white/88 shadow-[0_14px_36px_rgba(30,55,90,0.12)] backdrop-blur-xl"
            : "backdrop-blur-0 bg-transparent shadow-none",
        )}
        animate={{ height: scrolled ? 80 : 100 }}
        transition={{ duration: 0.26, ease: "easeOut" }}
      >
        <div className="container-1280 grid h-full grid-cols-[auto_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="홈으로"
          >
            <motion.div
              className="relative"
              style={{ aspectRatio: "125 / 160" }}
              animate={{ height: scrolled ? 52 : 60 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <Image
                src="/images/logo.png"
                alt="온유한 교회 로고"
                width={125}
                height={160}
                priority
                className={cn(
                  "h-full w-auto object-contain transition-[filter] duration-300",
                  !solidHeader && "brightness-0 invert",
                )}
              />
            </motion.div>
            <motion.span
              className={cn(
                "font-bold",
                solidHeader ? "text-foreground" : "text-white",
              )}
              animate={{ fontSize: scrolled ? 19 : 23 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              온유한 교회
            </motion.span>
          </Link>

          <nav
            className="hidden items-center gap-14 md:flex"
            aria-label="주요 메뉴"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group focus-visible:text-primary relative py-2 text-sm font-semibold transition-colors focus-visible:outline-none",
                  solidHeader
                    ? "text-muted-foreground hover:text-primary"
                    : "text-white/82 hover:text-white",
                )}
              >
                {item.label}
                <span className="bg-primary absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              </Link>
            ))}
          </nav>

          <Button
            ref={menuButtonRef}
            type="button"
            variant="ghost"
            size="icon"
            className={cn(
              "justify-self-end md:hidden",
              solidHeader ? "text-foreground" : "text-white hover:bg-white/10",
            )}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-controls="mobile-navigation"
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </Button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={overlayRef}
            id="mobile-navigation"
            className="fixed inset-0 z-40 min-h-svh bg-white/96 pt-[100px] backdrop-blur-xl md:hidden"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-label="모바일 메뉴"
          >
            <nav
              className="container-1280 flex flex-col py-8"
              aria-label="모바일 주요 메뉴"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-foreground hover:text-primary focus-visible:ring-ring rounded-md px-2 py-4 text-2xl font-bold transition-colors focus-visible:ring-2 focus-visible:outline-none"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
