"use client";

import Link from "next/link";
import NavHeader from "@/components/NavHeader";
import { useTranslation } from "@/context/LanguageContext";

export default function SignupPage() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col">
      <NavHeader />

      <div className="flex flex-1">
        {/* Left — Content */}
        <div
          className="flex w-full flex-col justify-center px-8 py-16 md:w-1/2 lg:px-20"
          style={{ backgroundColor: "#4D0259" }}
        >
          <div className="w-full max-w-md">
            <h1
              className="mb-4 text-2xl font-bold italic md:text-3xl"
              style={{ color: "#daf23f" }}
            >
              {t("signup.title")}
            </h1>

            <p className="mb-10 text-sm leading-relaxed text-white/90 md:text-base">
              {t("signup.subtitle")}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/signup/influencer"
                className="rounded-lg px-6 py-3 text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#daf23f", color: "#1a1a1a" }}
              >
                {t("signup.asInfluencer")}
              </Link>
              <Link
                href="/signup/brand"
                className="rounded-lg px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#E91E8C" }}
              >
                {t("signup.asBrand")}
              </Link>
            </div>
          </div>
        </div>

        {/* Right — Image */}
        <div className="relative hidden overflow-hidden md:block md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1200&q=80&auto=format&fit=crop"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(77, 2, 89, 0.35)" }}
          />
        </div>
      </div>
    </div>
  );
}
