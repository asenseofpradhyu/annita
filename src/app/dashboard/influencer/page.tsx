"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardHeader from "@/components/DashboardHeader";
import { useTranslation } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

const SIDEBAR_ITEMS = [
  { key: "influencerDashboard.sidebarDashboard", id: "dashboard" },
  { key: "influencerDashboard.sidebarOrders", id: "orders" },
  { key: "influencerDashboard.sidebarDownloads", id: "downloads" },
  { key: "influencerDashboard.sidebarAddresses", id: "addresses" },
  { key: "influencerDashboard.sidebarAccountDetails", id: "account" },
  { key: "influencerDashboard.sidebarLogOut", id: "logout" },
  { key: "influencerDashboard.sidebarSwitchBack", id: "switch" },
] as const;

export default function InfluencerDashboardPage() {
  const { t } = useTranslation();
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) return null;

  function handleSidebarClick(id: string) {
    if (id === "logout") {
      logout();
      window.location.href = "/";
      return;
    }
    if (id === "switch") {
      router.push("/");
      return;
    }
    setActiveTab(id);
  }

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: "#daf23f" }}>
      <DashboardHeader />

      <main className="flex-1 px-4 py-8 md:px-8 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row">
          {/* Sidebar */}
          <aside className="w-full shrink-0 rounded-xl bg-white p-6 shadow-sm md:w-64">
            <nav className="flex flex-col gap-1">
              {SIDEBAR_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSidebarClick(item.id)}
                  className={`rounded-lg px-4 py-2.5 text-left text-sm transition-colors ${
                    activeTab === item.id
                      ? "font-bold text-[#E91E8C]"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {t(item.key)}
                </button>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <section className="flex-1 rounded-xl bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm text-gray-600 md:text-base">
              {t("influencerDashboard.hello")}{" "}
              <span className="font-bold text-gray-900">{user.username}</span>{" "}
              <span className="text-gray-400">
                ({t("influencerDashboard.notYou")}{" "}
                <span className="font-bold text-gray-900">{user.username}</span>?{" "}
                <button
                  onClick={() => {
                    logout();
                    window.location.href = "/";
                  }}
                  className="text-[#E91E8C] underline underline-offset-2 transition-opacity hover:opacity-80"
                >
                  {t("influencerDashboard.sidebarLogOut")}
                </button>
                )
              </span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-500 md:text-base">
              {t("influencerDashboard.welcomeText")}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
