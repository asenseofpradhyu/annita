"use client";

import Link from "next/link";
import { useTranslation } from "@/context/LanguageContext";

export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#daf23f]">
      {/* TOP: Purple V-shaped section */}
      <div
        className="relative z-10 flex min-h-[55vh] items-center justify-center px-6 text-center bg-[#4D0259]"
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)",
        }}
      >
        <Link
          href="/bienvenidas-marcas"
          className="group flex flex-col items-center"
        >
          <div className="mb-2">
            <span className="block text-3xl font-bold tracking-tight text-[#daf23f] sm:text-4xl md:text-5xl lg:text-6xl">
              {t("hero.lookingFor")}
            </span>
            <span className="block text-3xl font-bold tracking-tight text-[#32006A] sm:text-4xl md:text-5xl lg:text-6xl">
              {t("hero.influencers")}
            </span>
          </div>
          <p className="mb-1 text-sm text-[#daf23f]/90 sm:text-base">
            {t("hero.promoteYourBrand")}
          </p>
          <p className="text-xs text-[#daf23f]/70 sm:text-sm">
            {t("hero.alreadyHaveAccount")}
          </p>
        </Link>
      </div>

      {/* BOTTOM: Lime section */}
      <div className="relative z-0 flex min-h-[45vh] items-center justify-center px-6 text-center bg-[#daf23f]">
        <Link
          href="/bienvenidos-influencers"
          className="group flex flex-col items-center"
        >
          <div className="mb-2">
            <span className="block text-3xl font-bold tracking-tight text-[#32006A] sm:text-4xl md:text-5xl lg:text-6xl">
              {t("hero.iAmAn")}
            </span>
            <span className="block text-3xl font-bold tracking-tight text-[#4D0259] sm:text-4xl md:text-5xl lg:text-6xl">
              {t("hero.influencer")}
            </span>
          </div>
          <p className="mb-1 text-sm text-[#32006A]/90 sm:text-base">
            {t("hero.receiveOffers")}
          </p>
          <p className="text-xs text-[#32006A]/70 sm:text-sm">
            {t("hero.alreadyHaveAccount")}
          </p>
        </Link>
      </div>
    </section>
  );
}
