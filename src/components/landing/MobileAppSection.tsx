import Image from "next/image";
import {
  ArrowUp,
  ChevronDown,
  Crown,
  FileText,
  Flame,
  Folder,
  Home,
  Mic,
  MoreVertical,
  Search,
  Star,
  Target,
  Upload,
  User,
} from "lucide-react";
import { PhoneTiltFrame } from "./PhoneTiltFrame";

function GooglePlayBadge() {
  return (
    <a
      href="#mobile-app"
      aria-label="Segera di Google Play"
      className="inline-flex h-13.5 items-center gap-3 rounded-xl border border-white/20 bg-black px-4.5 transition-[translate,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#0B0C14]"
    >
      <svg
        viewBox="0 0 24 26"
        className="size-6 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path d="M1.2 1.1L14 13 1.2 24.9c-.4-.3-.7-.8-.7-1.4V2.5c0-.6.3-1.1.7-1.4Z" fill="#00D2FF" />
        <path d="M1.2 1.1L17.9 9.3 14 13 1.2 1.1Z" fill="#00F076" />
        <path d="M1.2 24.9L14 13l3.9 3.7L1.2 24.9Z" fill="#FF3A44" />
        <path d="M17.9 9.3L22.6 11.6c1 .5 1 2.3 0 2.8l-4.7 2.3L14 13l3.9-3.7Z" fill="#FFC900" />
      </svg>
      <div className="text-left leading-none">
        <span className="font-ui block text-[9.5px] font-medium tracking-[0.06em] text-white/80 uppercase">
          Get it on
        </span>
        <span className="font-sans mt-0.5 block text-[17px] leading-tight font-semibold text-white">
          Google Play
        </span>
      </div>
    </a>
  );
}

function AppStoreSoonBadge() {
  return (
    <div
      aria-disabled="true"
      className="inline-flex h-13.5 cursor-default items-center gap-3 rounded-xl border border-white/12 bg-white/4 px-4.5"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5.5 shrink-0 text-[#7E869E]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.36 12.82c-.02-2.22 1.82-3.29 1.9-3.34-1.04-1.51-2.65-1.72-3.22-1.74-1.36-.14-2.67.81-3.36.81-.7 0-1.77-.79-2.91-.77-1.49.02-2.87.87-3.64 2.2-1.56 2.71-.4 6.72 1.11 8.91.74 1.07 1.62 2.27 2.78 2.23 1.12-.04 1.54-.72 2.89-.72 1.34 0 1.72.72 2.9.69 1.2-.02 1.96-1.09 2.69-2.16.86-1.24 1.21-2.45 1.23-2.51-.03-.01-2.35-.9-2.37-3.6ZM14.15 6.32c.61-.74 1.03-1.77.91-2.8-.88.04-1.96.59-2.59 1.33-.56.65-1.06 1.7-.93 2.7.99.08 1.99-.5 2.61-1.23Z" />
      </svg>
      <div className="text-left leading-none">
        <span className="font-ui block text-[10px] font-medium text-[#7E869E]">
          Dalam pengembangan
        </span>
        <span className="font-sans mt-0.5 block text-[17px] leading-tight font-semibold text-[#7E869E]">
          App Store
        </span>
      </div>
    </div>
  );
}

function PhoneMockup() {
  return (
    <PhoneTiltFrame>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-28 -left-[3px] h-8 w-[3px] rounded-l-sm bg-[#27272D]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-39 -left-[3px] h-11 w-[3px] rounded-l-sm bg-[#27272D]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-34 -right-[3px] h-13 w-[3px] rounded-r-sm bg-[#27272D]"
      />

      <div className="relative rounded-[46px] bg-linear-to-b from-[#2A2A30] via-[#121216] to-[#0A0A0D] p-[3px] shadow-[0_38px_82px_-20px_rgba(0,0,0,0.82),0_0_0_1px_rgba(255,255,255,0.12)]">
        <div className="relative overflow-hidden rounded-[43px] border-[7px] border-[#0A0A0D] bg-white select-none">
          <div className="font-ui flex items-center justify-between px-5 pt-2.5 pb-1 text-brand-ink">
            <span className="text-[10.5px] font-bold tracking-tight">9:41</span>
            <span className="h-5.5 w-20 rounded-full bg-[#0B0C14]" />
            <div className="flex items-center gap-1">
              <svg viewBox="0 0 16 12" className="h-2.5 w-3.5" fill="currentColor" aria-hidden="true">
                <rect x="0" y="8" width="2.5" height="4" rx="0.6" />
                <rect x="4" y="5.5" width="2.5" height="6.5" rx="0.6" />
                <rect x="8" y="3" width="2.5" height="9" rx="0.6" />
                <rect x="12" y="0.5" width="2.5" height="11.5" rx="0.6" />
              </svg>
              <svg viewBox="0 0 16 12" className="h-2.5 w-3" fill="currentColor" aria-hidden="true">
                <path d="M8 9.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM8 6.3a5 5 0 0 0-3.4 1.3.7.7 0 0 0 1 1 3.6 3.6 0 0 1 4.8 0 .7.7 0 1 0 1-1A5 5 0 0 0 8 6.3ZM8 3a8.4 8.4 0 0 0-5.8 2.3.7.7 0 0 0 1 1 7 7 0 0 1 9.6 0 .7.7 0 1 0 1-1A8.4 8.4 0 0 0 8 3Z" />
              </svg>
              <svg viewBox="0 0 22 12" className="h-2.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <rect x="1" y="1.5" width="17" height="9" rx="2" />
                <rect x="3" y="3.5" width="12.5" height="5" rx="0.8" fill="currentColor" stroke="none" />
                <path d="M20 4.5v3" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <div className="font-ui flex items-center justify-between gap-1.5 px-3.5 pt-2 pb-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-linear-to-r from-[#FF7B1B] to-[#F76703] px-2.5 py-1 text-[9.5px] font-bold text-white shadow-[0_3px_10px_-3px_rgba(247,103,3,0.55)]">
              <Crown className="size-2.5" strokeWidth={2.4} />
              <span>Upgrade Plus</span>
            </span>

            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FFF7D6] px-2 py-1 text-[9.5px] font-bold text-[#B45309]">
                <Flame className="size-2.5 fill-current text-[#F59E0B]" />
                <span>5</span>
              </span>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FFF1E6] px-2 py-1 text-[9.5px] font-bold text-[#EA580C]">
                <Star className="size-2.5 fill-current text-[#F97316]" />
                <span>Lv 3</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center px-3.5 pt-4.5">
            <Image
              src="/assets/mascot/kiko-reading.png"
              alt="Maskot Kiko sedang membaca"
              width={560}
              height={560}
              draggable={false}
              className="pointer-events-none size-19 object-contain"
            />

            <p className="font-sans mt-2 text-center text-[17px] leading-tight font-bold tracking-tight text-brand-ink">
              Belajar topik apa hari ini?
            </p>

            <div className="font-ui mt-3 w-full rounded-2xl border border-brand-border bg-white px-3.5 py-2.5 text-[11px] text-[#9CA3AF] shadow-[0_4px_14px_-8px_rgba(26,26,46,0.1)]">
              Cari atau tempel catatan...
            </div>

            <div className="font-ui mt-2.5 flex w-full items-center justify-between gap-1">
              <div className="flex items-center gap-1">
                <span className="inline-flex items-center gap-0.5 rounded-full border border-[#EEF0F4] bg-white px-2 py-1 text-[8.5px] font-semibold text-[#4B5563]">
                  <Mic className="size-2.5 text-[#10B981]" strokeWidth={2.2} />
                  <span>Rekam</span>
                </span>
                <span className="inline-flex items-center gap-0.5 rounded-full border border-[#EEF0F4] bg-white px-2 py-1 text-[8.5px] font-semibold text-[#4B5563]">
                  <Upload className="size-2.5 text-[#0284C7]" strokeWidth={2.2} />
                  <span>Unggah</span>
                </span>
                <span className="inline-flex items-center gap-0.5 rounded-full border border-[#EEF0F4] bg-white px-2 py-1 text-[8.5px] font-semibold text-[#4B5563]">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-2.5 text-[#EF4444]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9.5" />
                    <path d="M10.2 8.8L15.4 12l-5.2 3.2V8.8Z" fill="currentColor" stroke="none" />
                  </svg>
                  <span>Tautan</span>
                </span>
              </div>

              <span className="inline-flex size-6.5 shrink-0 items-center justify-center rounded-full bg-[#FFF1E6] text-brand-orange">
                <ArrowUp className="size-3.5" strokeWidth={2.4} />
              </span>
            </div>
          </div>

          <div className="font-ui mt-4.5 px-3.5 pb-15">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="font-sans text-[12px] font-bold text-brand-ink">
                  Koleksi materi
                </span>
                <span className="rounded-full bg-[#F3F4F6] px-1.5 py-0.5 text-[8.5px] font-bold text-[#6B7280] tabular-nums">
                  8
                </span>
              </div>
              <Search className="size-3.5 text-brand-ink" strokeWidth={2} />
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <span className="flex items-center justify-between rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-[8.5px] font-medium text-[#4B5563]">
                <span className="inline-flex items-center gap-1 truncate">
                  <Folder className="size-2.5 shrink-0 text-[#6B7280]" strokeWidth={2} />
                  <span className="truncate">Semua folder</span>
                </span>
                <ChevronDown className="size-2.5 shrink-0 text-[#6B7280]" />
              </span>
              <span className="flex items-center justify-between rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-[8.5px] font-medium text-[#4B5563]">
                <span className="inline-flex items-center gap-1 truncate">
                  <FileText className="size-2.5 shrink-0 text-[#6B7280]" strokeWidth={2} />
                  <span className="truncate">Semua tipe</span>
                </span>
                <ChevronDown className="size-2.5 shrink-0 text-[#6B7280]" />
              </span>
            </div>

            <div className="mt-2.5 space-y-2">
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#EEF0F4] bg-white px-2.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <FileText className="size-3.5" strokeWidth={1.9} />
                  </span>
                  <span className="font-sans truncate text-[10.5px] font-bold text-brand-ink">
                    Dasar Algoritma Bab 3
                  </span>
                </div>
                <MoreVertical className="size-3.5 shrink-0 text-[#6B7280]" />
              </div>

              <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#EEF0F4] bg-white px-2.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#EF4444]">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9.5" />
                      <path d="M10.2 8.8L15.4 12l-5.2 3.2V8.8Z" fill="currentColor" stroke="none" />
                    </svg>
                  </span>
                  <span className="font-sans text-[10.5px] leading-tight font-bold text-brand-ink">
                    Struktur sel dan respirasi
                  </span>
                </div>
                <MoreVertical className="size-3.5 shrink-0 text-[#6B7280]" />
              </div>

              <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#EEF0F4] bg-white px-2.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16A34A]">
                    <svg viewBox="0 0 18 14" className="h-3.5 w-4" fill="currentColor" aria-hidden="true">
                      <rect x="0" y="5" width="2" height="4" rx="1" />
                      <rect x="4" y="2" width="2" height="10" rx="1" />
                      <rect x="8" y="0" width="2" height="14" rx="1" />
                      <rect x="12" y="3" width="2" height="8" rx="1" />
                      <rect x="16" y="5.5" width="2" height="3" rx="1" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans truncate text-[10.5px] leading-tight font-bold text-brand-ink">
                      Catatan kuliah Statistika
                    </p>
                    <p className="truncate text-[8.5px] text-[#9CA3AF]">
                      Audio · baru saja disimpan
                    </p>
                  </div>
                </div>
                <MoreVertical className="size-3.5 shrink-0 text-[#6B7280]" />
              </div>
            </div>
          </div>

          <div className="font-ui absolute inset-x-3.5 bottom-3.5 grid grid-cols-3 rounded-full border border-[#EEF0F4] bg-white/95 px-3 py-2.5 shadow-[0_12px_28px_-8px_rgba(26,26,46,0.28)] backdrop-blur-sm">
            <span className="flex flex-col items-center gap-0.5 text-[#4B5563]">
              <Target className="size-3.5" strokeWidth={1.9} />
              <span className="text-[8.5px] font-medium">Latihan</span>
            </span>
            <span className="flex flex-col items-center gap-0.5 text-brand-orange">
              <Home className="size-3.5 fill-current" strokeWidth={1.9} />
              <span className="text-[8.5px] font-bold">Beranda</span>
            </span>
            <span className="flex flex-col items-center gap-0.5 text-[#4B5563]">
              <User className="size-3.5" strokeWidth={1.9} />
              <span className="text-[8.5px] font-medium">Akun</span>
            </span>
          </div>
        </div>
      </div>
    </PhoneTiltFrame>
  );
}

export function MobileAppSection() {
  return (
    <section
      id="mobile-app"
      aria-labelledby="mobile-app-heading"
      className="relative w-full overflow-hidden bg-[#191A2E] px-5 py-20 sm:px-6 sm:py-24 lg:py-26"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 size-140 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(247, 103, 3, 0.34) 0%, rgba(247, 103, 3, 0.1) 42%, transparent 72%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-28 size-150 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(28, 176, 246, 0.28) 0%, rgba(28, 176, 246, 0.08) 44%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <p className="font-handwriting inline-flex items-center gap-1.5 text-[26px] leading-none font-bold text-[#F5C842] sm:text-[29px]">
            <span>nyaman di genggaman</span>
            <svg
              viewBox="0 0 24 24"
              className="size-5 text-[#F5C842]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 1.5l2.4 7.1 7.1 2.4-7.1 2.4L12 20.5l-2.4-7.1-7.1-2.4 7.1-2.4L12 1.5Z" />
            </svg>
          </p>

          <h2
            id="mobile-app-heading"
            className="font-sans mt-3.5 text-[38px] leading-[1.08] font-bold tracking-tight text-white sm:text-[46px] lg:text-[52px]"
          >
            Tetap fokus belajar
            <br />
            dari mana saja
          </h2>

          <p className="font-ui mt-5 max-w-md text-[15px] leading-[1.6] font-normal text-[#A8AEC2] sm:text-[16.5px]">
            Akses catatan inti, kartu hafalan, dan latihan cepat langsung dari
            layar ponselmu tanpa tampilan yang berantakan.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <GooglePlayBadge />
            <AppStoreSoonBadge />
          </div>
        </div>

        <div className="w-full">
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}
