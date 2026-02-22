"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import NavHeader from "@/components/NavHeader";
import { useTranslation } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const { user } = useAuth();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(false);
    const success = login(username, password);
    if (success) {
      // redirect happens in useEffect after user state updates
    } else {
      setError(true);
    }
  }

  useEffect(() => {
    if (user) {
      router.push(user.role === "brand" ? "/dashboard" : "/dashboard/influencer");
    }
  }, [user, router]);

  return (
    <div className="flex min-h-screen flex-col">
      <NavHeader />

      <div className="flex flex-1">
        {/* Left — Form */}
        <div
          className="flex w-full flex-col items-center justify-center px-8 py-12 md:w-1/2 lg:px-20"
          style={{ backgroundColor: "#4D0259" }}
        >
          <div className="w-full max-w-md">
            <h1
              className="mb-10 text-center text-2xl font-bold italic md:text-3xl"
              style={{ color: "#daf23f" }}
            >
              {t("login.title")}
            </h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Error message */}
              {error && (
                <div className="rounded-lg bg-red-500/20 px-4 py-3 text-center text-sm font-medium text-red-200">
                  {t("dashboard.loginError")}
                </div>
              )}

              {/* Email / Username */}
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <MailIcon className="h-5 w-5" />
                </span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={t("login.emailPlaceholder")}
                  className="w-full rounded-lg border-0 bg-white py-3.5 pl-12 pr-4 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <LockIcon className="h-5 w-5" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("login.passwordPlaceholder")}
                  className="w-full rounded-lg border-0 bg-white py-3.5 pl-12 pr-12 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOffIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
              </div>

              {/* Stay logged in + forgot password */}
              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-white">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-white/30 bg-white/10 accent-[#daf23f]"
                  />
                  {t("login.stayLoggedIn")}
                </label>
                <a
                  href="#"
                  className="text-sm text-white underline underline-offset-2 transition-opacity hover:opacity-80"
                >
                  {t("login.forgotPassword")}
                </a>
              </div>

              {/* Login button */}
              <button
                type="submit"
                className="mt-2 w-full rounded-lg py-3.5 text-center text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#daf23f", color: "#1a1a1a" }}
              >
                {t("login.loginButton")}
              </button>
            </form>
          </div>
        </div>

        {/* Right — Image */}
        <div className="relative hidden overflow-hidden md:block md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=80&auto=format&fit=crop"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(77, 2, 89, 0.45)" }}
          />
        </div>
      </div>
    </div>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  );
}

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function EyeOffIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12c1.292 4.338 5.31 7.5 10.066 7.5.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
    </svg>
  );
}
