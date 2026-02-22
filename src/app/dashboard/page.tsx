"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DashboardHeader from "@/components/DashboardHeader";
import { useTranslation } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: "#0a0a0a" }}>
      <DashboardHeader />

      <main className="flex-1 px-6 py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Welcome + breadcrumb */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white md:text-3xl">
              {t("dashboard.welcome")} {user?.username}
            </h1>
            <div className="mt-1 flex items-center gap-1.5 text-sm text-white/50">
              <HomeSmallIcon className="h-4 w-4" />
              <span>/</span>
              <span>{t("dashboard.mainMenu")}</span>
            </div>
          </div>

          {/* Create Ad card */}
          <Link
            href="/dashboard"
            className="group block overflow-hidden rounded-2xl"
          >
            <div
              className="flex min-h-[320px] flex-col items-center justify-center px-6 py-16 transition-opacity group-hover:opacity-95 md:min-h-[400px]"
              style={{
                background: "linear-gradient(135deg, #daf23f 0%, #E91E8C 30%, #9B00E8 60%, #4D0259 100%)",
              }}
            >
              {/* Plus icon */}
              <div
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-full md:h-20 md:w-20"
                style={{ backgroundColor: "#daf23f" }}
              >
                <svg
                  className="h-8 w-8 md:h-10 md:w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="#4D0259"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
              </div>
              <h2 className="mb-1 text-xl font-bold text-white md:text-2xl">
                {t("dashboard.createAd")}
              </h2>
              <p className="text-sm text-white/80">
                {t("dashboard.createAdDesc")}
              </p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}

function HomeSmallIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
  );
}
