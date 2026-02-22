"use client";

import Image from "next/image";
import { useTranslation } from "@/context/LanguageContext";

export interface ProfileCardProps {
  name: string;
  views: string;
  tikTokOrMetric: string;
  imageSrc: string;
  imageAlt: string;
  highlighted?: boolean;
  linkHref?: string;
}

export default function ProfileCard({
  name,
  views,
  tikTokOrMetric,
  imageSrc,
  imageAlt,
  highlighted = false,
  linkHref = "https://myannita.com/",
}: ProfileCardProps) {
  const { t } = useTranslation();

  return (
    <div
      className={`flex min-w-[200px] max-w-[220px] shrink-0 flex-col items-center rounded-xl bg-white/5 px-4 py-5 backdrop-blur-sm ${
        highlighted ? "ring-2 ring-amber-400" : ""
      }`}
    >
      <div className="relative mb-3 h-20 w-20 overflow-hidden rounded-full bg-white/10">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={80}
          height={80}
          className="object-cover"
        />
      </div>
      <p className="mb-2 text-center font-semibold text-white">{name}</p>
      <div className="mb-3 flex items-center justify-center gap-3 text-sm text-white/90">
        <span className="flex items-center gap-1">
          <EyeIcon className="h-4 w-4" />
          {views}
        </span>
        <span className="flex items-center gap-1">
          <MusicIcon className="h-4 w-4" />
          {tikTokOrMetric}
        </span>
      </div>
      <a
        href={linkHref}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full rounded-lg py-2 text-center text-sm font-medium text-white transition-opacity hover:opacity-90"
        style={{ backgroundColor: "#4D0259" }}
      >
        {t("profile.linkMyannita")}
      </a>
    </div>
  );
}

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}

function MusicIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z"
      />
    </svg>
  );
}
