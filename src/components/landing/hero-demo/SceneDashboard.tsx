import { Lock } from "lucide-react";
import { MotionMascot } from "./MotionMascot";
import type { DemoStepId } from "./timeline";

export function SceneDashboard({
  stepId,
  mascotActive,
}: {
  stepId: DemoStepId;
  mascotActive: boolean;
}) {
  const clickStart = stepId === "dash-click-start";

  return (
    <div className="demo-scene-in font-ui flex h-full flex-1 flex-col overflow-hidden bg-white px-5 py-6 sm:px-8 sm:py-7">
      <div className="mx-auto w-full max-w-2xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
          <MotionMascot
            name="read"
            active={mascotActive}
            size={84}
            className="size-16 shrink-0 sm:size-20"
          />

          <div className="min-w-0 flex-1">
            <h3 className="font-sans text-2xl font-bold tracking-tight text-brand-ink sm:text-[30px]">
              Fotosintesis
            </h3>

            <div className="mt-2.5 flex items-center gap-3">
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#EEF0F4]">
                <div className="h-full w-full origin-left scale-x-[0.02] rounded-full bg-brand-orange" />
              </div>
              <span className="text-[11.5px] font-semibold text-[#6B7280] tabular-nums">
                0%
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span
                data-demo-target="btn-mulai"
                className={`btn-tactile-orange-sm inline-flex h-9 items-center justify-center rounded-full px-6 text-[12.5px] font-semibold text-white transition-[scale] duration-150 ${
                  clickStart ? "scale-95" : "scale-100"
                }`}
              >
                Mulai
              </span>
              <div className="text-[11.5px] leading-tight">
                <p className="text-[#8A90A2]">Berikutnya:</p>
                <p className="font-semibold text-brand-ink">Gambaran umum</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 border-t border-[#EEF0F4] pt-5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-sans text-base font-bold text-brand-ink">
              Daftar Bab
            </h4>
            <span className="text-[11.5px] text-[#6B7280]">
              0 dari 5 selesai
            </span>
          </div>

          <div className="relative mx-auto mt-5 h-66 w-full max-w-lg sm:h-72">
            <svg
              viewBox="0 0 520 270"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M275 56 C275 104 205 90 198 134"
                stroke="#94A3B8"
                strokeOpacity="0.65"
                strokeWidth="2"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />
              <path
                d="M198 162 C205 206 275 190 275 232"
                stroke="#94A3B8"
                strokeOpacity="0.65"
                strokeWidth="2"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />
            </svg>

            <div className="absolute top-3 left-[46%] flex items-center gap-3 -translate-x-1/2 rounded-2xl border border-[#FDBA74]/70 bg-[#FFF9F4] px-3.5 py-2.5 shadow-xs sm:left-[53%] sm:gap-4 sm:px-4">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-orange text-sm font-bold text-white shadow-[0_3px_0_0_#c45200]">
                1
              </span>
              <div className="min-w-0">
                <p className="whitespace-nowrap text-[12.5px] font-bold text-brand-ink sm:text-[13px]">
                  Gambaran umum
                </p>
                <p className="text-[10.5px] text-[#6B7280]">Bab 1</p>
              </div>
              <span className="btn-tactile-orange-sm hidden shrink-0 rounded-full px-3.5 py-1 text-[11px] font-semibold text-white sm:inline-flex">
                Mulai
              </span>
            </div>

            <div className="absolute top-[46%] left-[38%] flex -translate-x-1/2 items-center gap-3 sm:left-[38%]">
              <div className="hidden text-right sm:block">
                <p className="whitespace-nowrap text-[12.5px] font-medium text-[#6B7280]">
                  Tempat terjadinya: kloroplas
                </p>
              </div>
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[#DCE0E8] bg-[#F3F4F6] text-sm font-bold text-[#9CA3AF]">
                2
              </span>
              <div className="sm:hidden">
                <p className="max-w-36 text-[11.5px] font-medium text-[#6B7280]">
                  Tempat terjadinya: kloroplas
                </p>
              </div>
              <Lock className="hidden size-3.5 shrink-0 text-[#CBD5E1] sm:block" />
            </div>

            <div className="absolute bottom-3 left-[53%] flex -translate-x-1/2 items-center gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[#DCE0E8] bg-[#F3F4F6] text-sm font-bold text-[#9CA3AF]">
                3
              </span>
              <p className="whitespace-nowrap text-[12.5px] font-medium text-[#6B7280]">
                Reaksi terang
              </p>
              <Lock className="size-3.5 shrink-0 text-[#CBD5E1]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
