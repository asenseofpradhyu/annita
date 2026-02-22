"use client";

import Link from "next/link";
import NavHeader from "@/components/NavHeader";
import { useTranslation } from "@/context/LanguageContext";

export default function InfluencerWelcomePage() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col">
      <NavHeader />

      {/* Gradient background */}
      <div
        className="flex flex-1 items-center justify-center px-4 py-16"
        style={{
          background:
            "linear-gradient(135deg, #daf23f 0%, #a8b030 25%, #6b4a30 50%, #4D0259 100%)",
        }}
      >
        <div
          className="w-full max-w-2xl rounded-2xl px-8 py-12 md:px-14 md:py-14"
          style={{ backgroundColor: "rgba(10, 5, 20, 0.92)" }}
        >
          {/* Title */}
          <h1
            className="mb-5 text-center text-xl font-bold md:text-2xl"
            style={{ color: "#E91E8C" }}
          >
            {t("influencerWelcome.title")}
          </h1>

          {/* Body text */}
          <p className="mb-6 text-center text-sm leading-relaxed text-white/80 md:text-base">
            {t("influencerWelcome.body")}
          </p>

          {/* CTA question */}
          <p className="mb-10 text-center text-sm font-semibold text-white md:text-base">
            {t("influencerWelcome.cta")}
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/signup"
              className="flex-1 rounded-lg py-3.5 text-center text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#daf23f", color: "#1a1a1a" }}
            >
              {t("influencerWelcome.back")}
            </Link>
            <Link
              href="/signup/influencer/register"
              className="flex-1 rounded-lg py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#E91E8C" }}
            >
              {t("influencerWelcome.next")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
