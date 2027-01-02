"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import {
  type AuthUser,
  EXISTING_MOCK_EMAIL,
  MAX_EMAIL_LENGTH,
  MAX_NAME_LENGTH,
  type RegisterMockScenario,
  mockRegister,
} from "@/lib/mock-auth";

const SCENARIO_OPTIONS: { id: RegisterMockScenario; label: string }[] = [
  { id: "auto", label: "Otomatis" },
  { id: "201", label: "201 Sukses" },
  { id: "400", label: "400 Validasi" },
  { id: "409", label: "409 Konflik" },
];

export function RegisterForm() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const pendingFocusRef = useRef<"name" | "email" | "password" | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [scenario, setScenario] = useState<RegisterMockScenario>("auto");

  const [isLoading, setIsLoading] = useState(false);
  const [statusCode, setStatusCode] = useState<number | null>(null);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [createdUser, setCreatedUser] = useState<AuthUser | null>(null);

  const clearFieldError = (field: string) => {
    if (!fieldErrors[field]) return;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  useEffect(() => {
    if (isLoading || !pendingFocusRef.current) return;
    const target = pendingFocusRef.current;
    pendingFocusRef.current = null;
    if (target === "name") {
      nameRef.current?.focus();
    } else if (target === "email") {
      emailRef.current?.focus();
    } else if (target === "password") {
      passwordRef.current?.focus();
    }
  }, [isLoading]);

  const queueFirstErrorFocus = (errors: Record<string, string>) => {
    if (errors.name) {
      pendingFocusRef.current = "name";
    } else if (errors.email) {
      pendingFocusRef.current = "email";
    } else if (errors.password) {
      pendingFocusRef.current = "password";
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    setStatusCode(null);
    setBannerMessage(null);
    setFieldErrors({});
    setCreatedUser(null);

    try {
      const result = await mockRegister({ name, email, password }, scenario);
      setStatusCode(result.status);

      if (result.body.success) {
        setBannerMessage(result.body.message);
        setCreatedUser(result.body.data);
        return;
      }

      setBannerMessage(result.body.message);

      if (result.body.errors) {
        setFieldErrors(result.body.errors);
        queueFirstErrorFocus(result.body.errors);
      } else if (result.status === 409) {
        pendingFocusRef.current = "email";
      }
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setStatusCode(null);
    setBannerMessage(null);
    setFieldErrors({});
    setCreatedUser(null);
    setScenario("auto");
    window.setTimeout(() => nameRef.current?.focus(), 0);
  };

  return (
    <div className="w-full min-w-0">
      <div>
        <h1 className="font-sans text-[28px] leading-[1.14] font-bold tracking-tight text-brand-ink sm:text-[32px]">
          Buat akun baru
        </h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-brand-muted">
          Isi data singkat di bawah untuk mulai merapikan catatan belajarmu.
        </p>
      </div>

      {createdUser ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl border border-brand-green/45 bg-brand-green-soft p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 size-5 shrink-0 text-brand-green-dark"
              strokeWidth={2.2}
            />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-semibold text-brand-ink">
                {bannerMessage} (HTTP {statusCode})
              </p>
              <p className="mt-1 text-[13.5px] text-brand-muted">
                Akun mock telah dibuat. Silakan lanjut masuk untuk mendapatkan
                access token.
              </p>
              <dl className="mt-3 space-y-1.5 rounded-xl border border-brand-green/25 bg-white px-3.5 py-2.5 text-[13px]">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <dt className="shrink-0 text-brand-muted">Nama</dt>
                  <dd className="min-w-0 max-w-full font-medium wrap-anywhere text-brand-ink">
                    {createdUser.name}
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <dt className="shrink-0 text-brand-muted">Email</dt>
                  <dd className="min-w-0 max-w-full truncate font-medium text-brand-ink">
                    {createdUser.email}
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <dt className="shrink-0 text-brand-muted">Dibuat</dt>
                  <dd className="min-w-0 max-w-full font-medium text-brand-ink tabular-nums">
                    {createdUser.created_at}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  href="/login"
                  className="btn-tactile-orange-sm inline-flex min-h-10 items-center justify-center rounded-full px-4 py-2 text-center text-[13.5px] leading-tight font-medium whitespace-nowrap text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/40 sm:px-5 sm:text-[14px]"
                >
                  Ke halaman Masuk
                </Link>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-[13.5px] leading-tight font-medium whitespace-nowrap text-brand-ink transition-colors hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/40"
                >
                  Uji daftar lagi
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4.5">
          {bannerMessage && statusCode !== 201 && (
            <div
              role="alert"
              aria-live="assertive"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-[13.5px] text-red-800"
            >
              <AlertCircle
                className="mt-0.5 size-4.5 shrink-0 text-red-600"
                strokeWidth={2.2}
              />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  {bannerMessage} (HTTP {statusCode})
                </p>
                {statusCode === 409 && (
                  <p className="mt-0.5 text-[13px] text-red-700">
                    Gunakan email lain atau{" "}
                    <Link
                      href="/login"
                      className="font-semibold underline underline-offset-2 hover:text-red-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                    >
                      masuk ke akunmu
                    </Link>
                    .
                  </p>
                )}
              </div>
            </div>
          )}

          <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
              <label
                htmlFor="register-name"
                className="text-[13.5px] font-semibold text-brand-ink"
              >
                Nama lengkap
              </label>
              <span className="shrink-0 text-[12px] text-brand-muted tabular-nums">
                {name.length}/{MAX_NAME_LENGTH}
              </span>
            </div>
            <input
              ref={nameRef}
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={MAX_NAME_LENGTH}
              value={name}
              disabled={isLoading}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={
                fieldErrors.name ? "register-name-error" : undefined
              }
              onChange={(e) => {
                setName(e.target.value);
                clearFieldError("name");
              }}
              placeholder="Contoh: Nadia Putri"
              className={`h-11.5 w-full rounded-xl border bg-white px-3.5 text-[14.5px] text-brand-ink placeholder:text-[#9CA3AF] transition-colors outline-none disabled:cursor-not-allowed disabled:bg-neutral-50 ${
                fieldErrors.name
                  ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                  : "border-brand-border focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
              }`}
            />
            {fieldErrors.name && (
              <p
                id="register-name-error"
                role="alert"
                className="mt-1.5 text-[13px] font-medium text-red-600"
              >
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
              <label
                htmlFor="register-email"
                className="text-[13.5px] font-semibold text-brand-ink"
              >
                Email
              </label>
              <span className="shrink-0 text-[12px] text-brand-muted tabular-nums">
                {email.length}/{MAX_EMAIL_LENGTH}
              </span>
            </div>
            <input
              ref={emailRef}
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={MAX_EMAIL_LENGTH}
              value={email}
              disabled={isLoading}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? "register-email-error" : undefined
              }
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              placeholder="nama@email.com"
              className={`h-11.5 w-full rounded-xl border bg-white px-3.5 text-[14.5px] text-brand-ink placeholder:text-[#9CA3AF] transition-colors outline-none disabled:cursor-not-allowed disabled:bg-neutral-50 ${
                fieldErrors.email
                  ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                  : "border-brand-border focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
              }`}
            />
            {fieldErrors.email && (
              <p
                id="register-email-error"
                role="alert"
                className="mt-1.5 text-[13px] font-medium text-red-600"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="mb-1.5 block text-[13.5px] font-semibold text-brand-ink"
            >
              Password
            </label>
            <div className="relative">
              <input
                ref={passwordRef}
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                disabled={isLoading}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password
                    ? "register-password-error"
                    : "register-password-hint"
                }
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError("password");
                }}
                placeholder="Minimal 8 karakter"
                className={`h-11.5 w-full rounded-xl border bg-white pr-11 pl-3.5 text-[14.5px] text-brand-ink placeholder:text-[#9CA3AF] transition-colors outline-none disabled:cursor-not-allowed disabled:bg-neutral-50 ${
                  fieldErrors.password
                    ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                    : "border-brand-border focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Sembunyikan password" : "Lihat password"
                }
                aria-pressed={showPassword}
                disabled={isLoading}
                className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-brand-muted transition-colors hover:bg-neutral-100 hover:text-brand-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/40 disabled:cursor-not-allowed"
              >
                {showPassword ? (
                  <EyeOff className="size-4" strokeWidth={2} />
                ) : (
                  <Eye className="size-4" strokeWidth={2} />
                )}
              </button>
            </div>
            {fieldErrors.password ? (
              <p
                id="register-password-error"
                role="alert"
                className="mt-1.5 text-[13px] font-medium text-red-600"
              >
                {fieldErrors.password}
              </p>
            ) : (
              <p
                id="register-password-hint"
                className="mt-1.5 text-[12.5px] text-brand-muted"
              >
                Gunakan minimal 8 karakter.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            aria-busy={isLoading}
            className="btn-tactile-orange inline-flex h-12.5 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15.5px] font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/50 disabled:cursor-wait disabled:opacity-80"
          >
            {isLoading && (
              <Loader2 className="size-4.5 animate-spin" strokeWidth={2.2} />
            )}
            <span>{isLoading ? "Memproses..." : "Daftar Sekarang"}</span>
          </button>

          <p className="pt-1 text-center text-[13.5px] text-brand-muted">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="font-semibold text-brand-orange underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/40"
            >
              Masuk
            </Link>
          </p>

          <fieldset className="mt-5 border-t border-brand-border pt-4">
            <legend className="pr-2 text-[11.5px] font-semibold tracking-wider text-brand-muted uppercase">
              Mode simulasi mock
            </legend>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SCENARIO_OPTIONS.map((opt) => {
                const active = scenario === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    disabled={isLoading}
                    onClick={() => setScenario(opt.id)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-[12px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/40 disabled:cursor-not-allowed ${
                      active
                        ? "border-brand-ink bg-brand-ink text-white"
                        : "border-brand-border bg-white text-brand-muted hover:border-brand-ink/40 hover:text-brand-ink"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[12px] leading-relaxed text-brand-muted">
              Pada mode Otomatis, email{" "}
              <code className="rounded bg-neutral-100 px-1 py-0.5 text-[11.5px] text-brand-ink">
                {EXISTING_MOCK_EMAIL}
              </code>{" "}
              memicu respons <span className="font-semibold">409 Conflict</span>.
            </p>
          </fieldset>
        </form>
      )}
    </div>
  );
}
