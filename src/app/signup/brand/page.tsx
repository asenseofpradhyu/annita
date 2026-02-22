"use client";

import Link from "next/link";
import NavHeader from "@/components/NavHeader";
import { useTranslation } from "@/context/LanguageContext";

export default function BrandWelcomePage() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: "#0B0024" }}>
      <NavHeader />

      <div className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-2xl rounded-2xl px-8 py-12 md:px-14 md:py-16" style={{ backgroundColor: "#110630" }}>
          {/* Checkmark icon */}
          <div className="mb-6 flex justify-center">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full"
              style={{ backgroundColor: "#D000D0" }}
            >
              <CheckIcon className="h-9 w-9 text-white" />
            </div>
          </div>

          {/* Title */}
          <h1 className="mb-3 text-center text-2xl font-bold text-white md:text-3xl">
            {t("brandWelcome.title")}
          </h1>

          {/* Subtitle */}
          <p className="mb-8 text-center text-sm text-white/70 md:text-base">
            {t("brandWelcome.subtitle")}
          </p>

          {/* Why choose us */}
          <h2 className="mb-6 text-center text-lg font-bold text-white">
            {t("brandWelcome.whyChooseUs")}
          </h2>

          {/* Benefits */}
          <div className="mb-10 space-y-4">
            <BenefitRow
              label={t("brandWelcome.fastLabel")}
              description={t("brandWelcome.fastDesc")}
            />
            <BenefitRow
              label={t("brandWelcome.secureLabel")}
              description={t("brandWelcome.secureDesc")}
            />
            <BenefitRow
              label={t("brandWelcome.easyLabel")}
              description={t("brandWelcome.easyDesc")}
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/signup"
              className="flex-1 rounded-lg border border-white/20 bg-transparent py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/5"
            >
              {t("brandWelcome.back")}
            </Link>
            <Link
              href="/signup/brand/register"
              className="flex-1 rounded-lg py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#C000E0" }}
            >
              {t("brandWelcome.next")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function BenefitRow({
  label,
  description,
}: {
  label: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="#22c55e"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 12.75l6 6 9-13.5"
          />
        </svg>
      </span>
      <p className="text-sm text-white/80 md:text-base">
        <span className="font-bold text-[#daf23f]">{label}</span>{" "}
        {description}
      </p>
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 12.75l6 6 9-13.5"
      />
    </svg>
  );
}
