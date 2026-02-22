"use client";

import { useState, useRef } from "react";
import NavHeader from "@/components/NavHeader";
import { useTranslation } from "@/context/LanguageContext";

const COUNTRY_CODES = [
  { label: "Argentina (+54)", value: "+54" },
  { label: "España (+34)", value: "+34" },
  { label: "México (+52)", value: "+52" },
  { label: "Colombia (+57)", value: "+57" },
  { label: "Chile (+56)", value: "+56" },
  { label: "Perú (+51)", value: "+51" },
  { label: "USA (+1)", value: "+1" },
  { label: "Brasil (+55)", value: "+55" },
  { label: "India (+91)", value: "+91" },
  { label: "UK (+44)", value: "+44" },
];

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

const GENDER_KEYS = ["male", "female", "nonBinary", "preferNotToSay"] as const;

export default function InfluencerRegisterPage() {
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
          <Stepper
            currentStep={step}
            totalSteps={totalSteps}
            stepLabel={t("influencerRegister.step")}
          />

          {/* Step content */}
          <div className="mt-6 flex flex-1 flex-col">
            {step === 1 && <Step1 t={t} />}
            {step === 2 && (
              <Step2
                t={t}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                fileName={fileName}
                setFileName={setFileName}
                fileInputRef={fileInputRef}
              />
            )}
            {step === 3 && <Step3 t={t} />}

            {/* Buttons */}
            <div className="mt-8 flex items-center justify-between gap-4">
              {step > 1 && step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="flex-1 rounded-lg py-3.5 text-center text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#daf23f", color: "#1a1a1a" }}
                >
                  {t("influencerRegister.back")}
                </button>
              ) : step === 1 ? (
                <button
                  type="button"
                  onClick={() => window.history.back()}
                  className="flex-1 rounded-lg py-3.5 text-center text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#daf23f", color: "#1a1a1a" }}
                >
                  {t("influencerRegister.back")}
                </button>
              ) : null}

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className="flex-1 rounded-lg py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#E91E8C" }}
                >
                  {t("influencerRegister.next")}
                </button>
              ) : null}

              {step === 3 && (
                <button
                  type="button"
                  className="rounded-lg px-8 py-3.5 text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#daf23f", color: "#1a1a1a" }}
                >
                  {t("influencerRegister.enter")}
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
          <div
            key={stepNum}
            className="flex flex-1 flex-col items-center gap-1"
          >
            <div className="flex w-full items-center">
              <div
                className="h-1.5 w-full rounded-full transition-colors"
                style={{
                  backgroundColor: isActive
                    ? "#daf23f"
                    : "rgba(255,255,255,0.2)",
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

/* ── Step 1: Personal info ───────────────────────────── */

function Step1({ t }: { t: (key: string) => string }) {
  return (
    <>
      <h1
        className="mb-0 text-center text-xl font-bold italic md:text-2xl"
        style={{ color: "#daf23f" }}
      >
        {t("influencerRegister.step1Title")}
      </h1>
      <h2
        className="mb-1 text-center text-lg font-bold italic md:text-xl"
        style={{ color: "#E91E8C" }}
      >
        {t("influencerRegister.step1Subtitle")}
      </h2>
      <p className="mb-8 text-center text-sm text-white/80">
        {t("influencerRegister.step1Desc")}
      </p>

      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder={t("influencerRegister.firstName")}
          className="w-full rounded-lg border-0 bg-white px-4 py-3.5 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
        />
        <input
          type="text"
          placeholder={t("influencerRegister.lastName")}
          className="w-full rounded-lg border-0 bg-white px-4 py-3.5 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
        />
        <input
          type="date"
          placeholder={t("influencerRegister.dateOfBirth")}
          className="w-full rounded-lg border-0 bg-white px-4 py-3.5 text-sm text-gray-700 shadow-sm outline-none focus:ring-2 focus:ring-[#daf23f]"
        />
        <select
          defaultValue=""
          className="w-full appearance-none rounded-lg border-0 bg-white px-4 py-3.5 text-sm text-gray-700 shadow-sm outline-none focus:ring-2 focus:ring-[#daf23f]"
        >
          <option value="" disabled>
            {t("influencerRegister.gender")}
          </option>
          {GENDER_KEYS.map((key) => (
            <option key={key} value={key}>
              {t(`influencerRegister.genderOptions.${key}`)}
            </option>
          ))}
        </select>

        <p className="mt-2 text-sm font-semibold text-white">
          {t("influencerRegister.cityQuestion")}
        </p>
        <input
          type="text"
          placeholder={t("influencerRegister.city")}
          className="w-full rounded-lg border-0 bg-white px-4 py-3.5 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
        />
      </div>
    </>
  );
}

/* ── Step 2: Account creation ────────────────────────── */

function Step2({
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
        {t("influencerRegister.step2Title")}
      </h1>
      <h2
        className="mb-1 text-center text-lg font-bold italic md:text-xl"
        style={{ color: "#E91E8C" }}
      >
        {t("influencerRegister.step2Subtitle")}
      </h2>
      <p className="mb-6 text-center text-sm text-white/80">
        {t("influencerRegister.step2Desc")}
      </p>

      <div className="flex flex-col gap-4">
        {/* Username */}
        <input
          type="text"
          placeholder={t("influencerRegister.createUser")}
          className="w-full rounded-lg border-0 bg-white px-4 py-3.5 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
        />

        {/* Categories */}
        <p className="mt-1 text-sm font-semibold text-white">
          {t("influencerRegister.categoriesLabel")}
        </p>
        <select
          defaultValue=""
          className="w-full appearance-none rounded-lg border-0 bg-white px-4 py-3.5 text-sm text-gray-700 shadow-sm outline-none focus:ring-2 focus:ring-[#daf23f]"
        >
          <option value="" disabled>
            {t("influencerRegister.categories")}
          </option>
          {CATEGORY_KEYS.map((key) => (
            <option key={key} value={key}>
              {t(`brandRegister.categoryOptions.${key}`)}
            </option>
          ))}
        </select>

        {/* Email */}
        <input
          type="email"
          placeholder={t("influencerRegister.email")}
          className="w-full rounded-lg border-0 bg-white px-4 py-3.5 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
        />

        {/* Phone row */}
        <div className="flex gap-3">
          <select
            defaultValue="+54"
            className="w-[45%] appearance-none rounded-lg border-0 bg-white px-4 py-3.5 text-sm text-gray-700 shadow-sm outline-none focus:ring-2 focus:ring-[#daf23f]"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <input
            type="tel"
            placeholder={t("influencerRegister.phoneNumber")}
            className="flex-1 rounded-lg border-0 bg-white px-4 py-3.5 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder={t("influencerRegister.createPassword")}
            className="w-full rounded-lg border-0 bg-white px-4 py-3.5 pr-12 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#daf23f]"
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
              {t("influencerRegister.uploadPhoto")}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
              >
                {t("influencerRegister.chooseFile")}
              </button>
              <span className="text-xs text-white/50">
                {fileName || t("influencerRegister.noFileChosen")}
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
              {t("influencerRegister.agreeTerms")}{" "}
              <a
                href="https://myannita.com/condiciones-de-uso"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                {t("influencerRegister.termsLink")}
              </a>
            </span>
          </label>
          <label className="flex items-start gap-2 text-sm text-white/90">
            <input
              type="checkbox"
              defaultChecked
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/10 accent-[#22c55e]"
            />
            <span>{t("influencerRegister.whatsappNotif")}</span>
          </label>
          <label className="flex items-start gap-2 text-sm text-white/90">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/10 accent-[#daf23f]"
            />
            <span>{t("influencerRegister.updatesNotif")}</span>
          </label>
        </div>
      </div>
    </>
  );
}

/* ── Step 3: Connect social networks ─────────────────── */

function Step3({ t }: { t: (key: string) => string }) {
  return (
    <>
      <div className="mb-6 text-center">
        <span className="text-lg italic text-white md:text-xl">
          {t("influencerRegister.step3Title")}{" "}
        </span>
        <span className="text-lg font-bold text-white md:text-xl">
          {t("influencerRegister.step3Subtitle")}
        </span>
        <p className="mt-1 text-lg font-bold" style={{ color: "#daf23f" }}>
          {t("influencerRegister.step3Label")}
        </p>
      </div>

      {/* Info box */}
      <div
        className="mb-8 rounded-lg border px-5 py-4"
        style={{ borderColor: "#daf23f" }}
      >
        <p className="text-center text-xs leading-relaxed text-white/80 md:text-sm">
          {t("influencerRegister.step3Info")}
        </p>
        <p className="mt-2 text-center text-xs font-semibold text-white/90 md:text-sm">
          <LockIcon className="mr-1 inline-block h-4 w-4 align-text-bottom" />
          {t("influencerRegister.step3Privacy")}
        </p>
      </div>

      {/* Instagram */}
      <div className="mb-6">
        <h3 className="mb-3 text-center text-sm font-bold italic text-white md:text-base">
          {t("influencerRegister.instagram")}
        </h3>
        <div className="flex items-center justify-center gap-3 rounded-lg border border-white/20 px-4 py-3">
          <span className="text-sm text-white/60">@</span>
          <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
            <InstagramIcon className="h-5 w-5 text-white" />
            <span className="text-sm font-semibold text-white">0</span>
          </div>
          <button
            type="button"
            className="rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#E91E8C" }}
          >
            {t("influencerRegister.connect")}
          </button>
        </div>
      </div>

      {/* TikTok */}
      <div className="mb-6">
        <h3 className="mb-3 text-center text-sm font-bold italic text-white md:text-base">
          {t("influencerRegister.tiktok")}
        </h3>
        <div className="flex items-center justify-center gap-3 rounded-lg border border-white/20 px-4 py-3">
          <span className="text-sm text-white/60">@</span>
          <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
            <TikTokIcon className="h-5 w-5 text-white" />
            <span className="text-sm font-semibold text-white">0</span>
          </div>
          <button
            type="button"
            className="rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#E91E8C" }}
          >
            {t("influencerRegister.connect")}
          </button>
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

function LockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.067-.06-1.407-.06-4.123v-.08c0-2.643.012-2.987.06-4.043.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.808.066-1.005.055-1.678.24-2.34.514a3.902 3.902 0 00-1.382 1.382 3.902 3.902 0 00-.514 2.34c-.055 1.024-.066 1.352-.066 3.808v.468c0 2.456.011 2.784.066 3.808.055 1.005.24 1.678.514 2.34.27.666.648 1.244 1.382 1.382.662.274 1.335.459 2.34.514 1.024.055 1.352.066 3.808.066h.468c2.456 0 2.784-.011 3.808-.066 1.005-.055 1.678-.24 2.34-.514a3.902 3.902 0 001.382-1.382c.274-.662.459-1.335.514-2.34.055-1.024.066-1.352.066-3.808v-.468c0-2.456-.011-2.784-.066-3.808a3.902 3.902 0 00-.514-2.34 3.902 3.902 0 00-1.382-1.382c-.662-.274-1.335-.459-2.34-.514-1.024-.055-1.352-.066-3.808-.066zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 8.468a3.333 3.333 0 110-6.666 3.333 3.333 0 010 6.666zm5.338-9.87a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z" clipRule="evenodd" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
    </svg>
  );
}
