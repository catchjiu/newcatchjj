"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Lang } from "@/types";

const NAV_ITEMS = [
  { href: "/#about", label: "About", labelZh: "關於我們" },
  { href: "/#coaches", label: "Coaches", labelZh: "教練團隊" },
  { href: "/#schedule", label: "Schedule", labelZh: "課程時間" },
  { href: "/#pricing", label: "Pricing", labelZh: "收費方案" },
  { href: "/blog", label: "Blog", labelZh: "部落格" },
  { href: "/#contact", label: "Contact", labelZh: "聯絡我們" },
];

interface HeaderProps {
  lang?: Lang;
}

export function Header({ lang = "en" }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentLang, setCurrentLang] = useState<Lang>(lang);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const t = (en: string, zh: string) => (currentLang === "zh" ? zh : en);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">CJ</span>
            </div>
            <span className="font-bold text-gray-900 text-lg">CatchJJ</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                  pathname === item.href
                    ? "text-purple-600 bg-purple-50"
                    : "text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                )}
              >
                {t(item.label, item.labelZh)}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language switcher */}
            <button
              onClick={() => setCurrentLang(currentLang === "en" ? "zh" : "en")}
              className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-purple-600 border border-gray-200 rounded-lg hover:border-purple-300 transition-all"
            >
              {currentLang === "en" ? "中文" : "EN"}
            </button>

            <Link
              href="/login"
              className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-purple-600 transition-colors"
            >
              {t("Log In", "登入")}
            </Link>

            <Link
              href="/#trial"
              className="px-4 py-2 text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors shadow-sm"
            >
              {t("Free Trial", "免費體驗")}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg"
              >
                {t(item.label, item.labelZh)}
              </Link>
            ))}
            <hr className="my-2 border-gray-100" />
            <div className="flex items-center gap-2 pt-1">
              <Link
                href="/login"
                className="flex-1 text-center px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-200 rounded-lg"
              >
                {t("Log In", "登入")}
              </Link>
              <Link
                href="/#trial"
                className="flex-1 text-center px-4 py-2 text-sm font-semibold text-white bg-purple-600 rounded-lg"
              >
                {t("Free Trial", "免費體驗")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
