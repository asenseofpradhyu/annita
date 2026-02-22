"use client";

import Link from "next/link";
import { useTranslation } from "@/context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const NAV_LINK_CLASS =
  "text-[#32006A] font-semibold hover:opacity-80 transition-opacity";

export default function NavHeader() {
  const { t } = useTranslation();

  return (
    <header
      className="sticky top-0 z-50 w-full border-b-0"
      style={{ backgroundColor: "#daf23f" }}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-0.5 text-xl font-bold tracking-tight"
          style={{ color: "#4D0259" }}
        >
          <span>MyAnn</span>
          <span className="relative inline-block">
            i
            <span
              className="absolute -top-1 left-1/2 -translate-x-1/2 text-[10px]"
              aria-hidden
            >
              ♥
            </span>
          </span>
          <span>ta</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="#about" className={NAV_LINK_CLASS}>
            {t("nav.about")}
          </Link>
          <Link href="#how-it-works" className={NAV_LINK_CLASS}>
            {t("nav.howItWorks")}
          </Link>
          <Link href="#contact" className={NAV_LINK_CLASS}>
            {t("nav.contact")}
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            href="/signup"
            className="rounded px-4 py-2 text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#E91E8C" }}
          >
            {t("nav.createAccount")}
          </Link>
          <Link
            href="/login"
            className="text-sm font-bold uppercase tracking-wider text-white hover:opacity-90"
            style={{ textShadow: "0 1px 2px rgba(0,0,0,0.12)" }}
          >
            {t("nav.login")}
          </Link>
        </div>
      </nav>
    </header>
  );
}
