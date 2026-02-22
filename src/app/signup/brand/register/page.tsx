"use client";

import { useState, useRef } from "react";
import NavHeader from "@/components/NavHeader";
import { useTranslation } from "@/context/LanguageContext";

const CATEGORY_KEYS = [
  "fashion",
  "beauty",
  "food",
  "tech",
  "health",
  "travel",
  "sports",
  "entertainment",
  "education",
  "other",
] as const;

const COUNTRY_CODES = [
  { label: "Argentina (+54)", value: "+54" },
  { label: "España (+34)", value: "+34" },
  { label: "México (+52)", value: "+52" },
  { label: "Colombia (+57)", value: "+57" },
  { label: "Chile (+56)", value: "+56" },
  { label: "Perú (+51)", value: "+51" },
  { label: "USA (+1)", value: "+1" },
  { label: "Brasil (+55)", value: "+55" },
  { label: "Uruguay (+598)", value: "+598" },
  { label: "Paraguay (+595)", value: "+595" },
];

export default function BrandRegisterPage() {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalSteps = 3;

  return (
    <div className="flex min-h-screen flex-col">
      <NavHeader />

      <div className="flex flex-1">
        {/* Left — Form */}
        <div
          className="flex w-full flex-col px-8 py-8 md:w-1/2 lg:px-16"
          style={{ backgroundColor: "#4D0259" }}
        >
          {/* Stepper */}
          <Stepper currentStep={step} totalSteps={totalSteps} stepLabel={t("brandRegister.step")} />

          {/* Step content */}
          <div className="mt-6 flex flex-1 flex-col">
            {step === 1 && <Step1 t={t} />}
            {step === 2 && <Step2 t={t} />}
            {step === 3 && (
              <Step3
                t={t}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                fileName={fileName}
                setFileName={setFileName}
                fileInputRef={fileInputRef}
              />
            )}

            {/* Buttons */}
            <div className="mt-8 flex items-center justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="rounded-lg px-6 py-3 text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#daf23f", color: "#1a1a1a" }}
                >
                  {t("brandRegister.back")}
                </button>
              ) : (
                <div />
              )}

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className={`rounded-lg px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90 ${
                    step === 1 ? "w-full" : ""
                  }`}
                  style={{ backgroundColor: "#E91E8C" }}
                >
                  {t("brandRegister.next")}
                </button>
              ) : (
                <button
                  type="button"
                  className="rounded-lg px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#E91E8C" }}
                >
                  {t("brandRegister.register")}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right — Image */}
        <div className="relative hidden overflow-hidden md:block md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80&auto=format&fit=crop"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(77, 2, 89, 0.4)" }}
          />
        </div>
      </div>
    </div>
  );
}

/* ── Stepper ─────────────────────────────────────────── */

function Stepper({
  currentStep,
  totalSteps,
  stepLabel,
}: {
  currentStep: number;
  totalSteps: number;
  stepLabel: string;
}) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: totalSteps }, (_, i) => {
        const stepNum = i + 1;
        const isActive = stepNum <= currentStep;
        return (
          <div key={stepNum} className="flex flex-1 flex-col items-center gap-1">
            <div className="flex w-full items-center">
              <div
                className="h-1.5 w-full rounded-full transition-colors"
                style={{
                  backgroundColor: isActive ? "#daf23f" : "rgba(255,255,255,0.2)",
                }}
              />
            </div>
            <span
              className="text-xs font-semibold transition-colors"
              style={{
                color: isActive ? "#daf23f" : "rgba(255,255,255,0.4)",
              }}
            >
              {stepLabel} {stepNum}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ── Step 1: Company info ────────────────────────────── */

function Step1({ t }: { t: (key: string) => string }) {
  return (
    <>
      <h1
        className="mb-1 text-center text-xl font-bold italic md:text-2xl"
        style={{ color: "#E91E8C" }}
      >
        {t("brandRegister.step1Title")}
      </h1>
      <p className="mb-8 text-center text-sm text-white/80">
        {t("brandRegister.step1Subtitle")}
      </p>

      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder={t("brandRegister.companyName")}
          className="w-full rounded-lg border-0 bg-white py-3.5 px-4 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
        />
        <input
          type="text"
          placeholder={t("brandRegister.city")}
          className="w-full rounded-lg border-0 bg-white py-3.5 px-4 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
        />
      </div>
    </>
  );
}

/* ── Step 2: Business details ────────────────────────── */

function Step2({ t }: { t: (key: string) => string }) {
  return (
    <>
      <h1
        className="mb-1 text-center text-xl font-bold italic md:text-2xl"
        style={{ color: "#E91E8C" }}
      >
        {t("brandRegister.step2Title")}
      </h1>
      <p className="mb-8 text-center text-sm text-white/80">
        {t("brandRegister.step2Subtitle")}
      </p>

      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder={t("brandRegister.describeBusiness")}
          className="w-full rounded-lg border-0 bg-white py-3.5 px-4 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
        />
        <select
          defaultValue=""
          className="w-full appearance-none rounded-lg border-0 bg-white py-3.5 px-4 text-sm text-gray-700 shadow-sm outline-none focus:ring-2 focus:ring-[#daf23f]"
        >
          <option value="" disabled>
            {t("brandRegister.category")}
          </option>
          {CATEGORY_KEYS.map((key) => (
            <option key={key} value={key}>
              {t(`brandRegister.categoryOptions.${key}`)}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}

/* ── Step 3: Account creation ────────────────────────── */

function Step3({
  t,
  showPassword,
  setShowPassword,
  fileName,
  setFileName,
  fileInputRef,
}: {
  t: (key: string) => string;
  showPassword: boolean;
  setShowPassword: (v: boolean) => void;
  fileName: string;
  setFileName: (v: string) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
}) {
  return (
    <>
      <h1
        className="mb-0 text-center text-xl font-bold italic md:text-2xl"
        style={{ color: "#daf23f" }}
      >
        {t("brandRegister.step3Title")}
      </h1>
      <h2
        className="mb-1 text-center text-lg font-bold italic md:text-xl"
        style={{ color: "#E91E8C" }}
      >
        {t("brandRegister.step3Subtitle")}
      </h2>
      <p className="mb-6 text-center text-sm text-white/80">
        {t("brandRegister.step3Desc")}
      </p>

      <div className="flex flex-col gap-4">
        {/* Username */}
        <input
          type="text"
          placeholder={t("brandRegister.username")}
          className="w-full rounded-lg border-0 bg-white py-3.5 px-4 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
        />

        {/* Phone row */}
        <div className="flex gap-3">
          <select
            defaultValue="+54"
            className="w-[45%] appearance-none rounded-lg border-0 bg-white py-3.5 px-4 text-sm text-gray-700 shadow-sm outline-none focus:ring-2 focus:ring-[#daf23f]"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <input
            type="tel"
            placeholder={t("brandRegister.phoneNumber")}
            className="flex-1 rounded-lg border-0 bg-white py-3.5 px-4 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
          />
        </div>

        {/* Email */}
        <input
          type="email"
          placeholder={t("brandRegister.email")}
          className="w-full rounded-lg border-0 bg-white py-3.5 px-4 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
        />

        {/* Password label */}
        <p
          className="mt-1 text-sm font-semibold italic"
          style={{ color: "#daf23f" }}
        >
          {t("brandRegister.passwordLabel")}
        </p>

        {/* Password input */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder={t("brandRegister.password")}
            className="w-full rounded-lg border-0 bg-white py-3.5 px-4 pr-12 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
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

        {/* Photo upload */}
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-white/10">
            <PhotoIcon className="h-8 w-8 text-white/40" />
          </div>
          <div>
            <p className="mb-1.5 text-xs text-white/70">
              {t("brandRegister.uploadPhoto")}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
              >
                {t("brandRegister.chooseFile")}
              </button>
              <span className="text-xs text-white/50">
                {fileName || t("brandRegister.noFileChosen")}
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setFileName(file ? file.name : "");
                }}
              />
            </div>
          </div>
        </div>

        {/* Checkboxes */}
        <div className="mt-2 flex flex-col gap-3">
          <label className="flex items-start gap-2 text-sm text-white/90">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/10 accent-[#daf23f]"
            />
            <span>
              {t("brandRegister.agreeTerms")}{" "}
              <a
                href="https://myannita.com/condiciones-de-uso"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                {t("brandRegister.termsLink")}
              </a>
            </span>
          </label>
          <label className="flex items-start gap-2 text-sm text-white/90">
            <input
              type="checkbox"
              defaultChecked
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/10 accent-[#22c55e]"
            />
            <span>{t("brandRegister.whatsappNotif")}</span>
          </label>
          <label className="flex items-start gap-2 text-sm text-white/90">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/10 accent-[#daf23f]"
            />
            <span>{t("brandRegister.updatesNotif")}</span>
          </label>
        </div>
      </div>
    </>
  );
}

/* ── Icons ───────────────────────────────────────────── */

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

function PhotoIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21zm14.25-12a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
    </svg>
  );
}
