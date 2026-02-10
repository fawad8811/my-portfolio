"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { cn } from "@/lib/cn";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.45 }}
      className={cn(
        "sticky top-0 z-40 border-b border-transparent bg-gradient-to-b from-background/90 via-background/80 to-background/40 backdrop-blur-md transition-all",
        scrolled &&
          "border-zinc-200/70 bg-background/90 shadow-[0_16px_40px_rgba(15,23,42,0.08)] dark:border-zinc-800/80"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-sky-500 via-indigo-500 to-violet-500 text-xs font-semibold text-white shadow-md dark:from-sky-400 dark:via-indigo-400 dark:to-violet-400 dark:text-zinc-950">
            FA
          </div>
          <div className="flex flex-col leading-tight">
            <span
              id="header-name"
              className="text-sm font-semibold text-zinc-900 dark:text-zinc-50"
            >
              Fawad Ahmad
            </span>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Mobile · Web · AI
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-300 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative px-1 py-0.5 text-sm transition-all duration-150 hover:text-zinc-900 dark:hover:text-zinc-50 hover:scale-[1.05]",
                pathname === item.href && "text-zinc-950 dark:text-zinc-50"
              )}
            >
              {item.label}
              {pathname === item.href && (
                <span className="absolute inset-x-1 -bottom-1 h-px bg-gradient-to-r from-zinc-900/0 via-zinc-900/80 to-zinc-900/0 dark:from-zinc-100/0 dark:via-zinc-100 dark:to-zinc-100/0" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AnimatedThemeToggler className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 shadow-sm transition hover:border-zinc-400 hover:text-zinc-50" />
          <Button
            asChild
            size="sm"
            className="hidden rounded-full px-4 md:inline-flex"
          >
            <Link href="/contact">Book a call</Link>
          </Button>
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:border-zinc-900 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-zinc-200/70 bg-background/95 px-4 pb-4 pt-2 text-sm shadow-sm dark:border-zinc-800/70 md:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-3 py-2 font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900/60",
                  pathname === item.href &&
                    "bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button
              asChild
              size="sm"
              className="mt-2 w-full rounded-xl justify-center"
            >
              <Link href="/contact">Book a call</Link>
            </Button>
          </nav>
        </div>
      )}
    </motion.header>
  );
}

