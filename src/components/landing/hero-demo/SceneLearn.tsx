import type { CSSProperties } from "react";
import { X, Zap } from "lucide-react";
import { MotionMascot } from "./MotionMascot";
import type { DemoStepId } from "./timeline";

const OPTIONS = [
  { key: "1", label: "Mitokondria" },
  { key: "2", label: "Kloroplas" },
  { key: "3", label: "Ribosom" },
  { key: "4", label: "Inti sel" },
];

const LEFT_DOTS = [
  { x: "-135px", y: "-170px", c: "#F76703", s: "size-2", d: "0ms" },
  { x: "-95px", y: "-220px", c: "#FFC700", s: "size-1.5", d: "20ms" },
  { x: "-55px", y: "-145px", c: "#58CC02", s: "size-2", d: "45ms" },
  { x: "-15px", y: "-250px", c: "#1CB0F6", s: "size-1.5", d: "10ms" },
  { x: "32px", y: "-185px", c: "#FFC700", s: "size-2", d: "35ms" },
  { x: "78px", y: "-130px", c: "#F76703", s: "size-1.5", d: "60ms" },
  { x: "-115px", y: "-95px", c: "#1CB0F6", s: "size-2", d: "50ms" },
  { x: "-42px", y: "-82px", c: "#F76703", s: "size-1.5", d: "15ms" },
  { x: "12px", y: "-112px", c: "#58CC02", s: "size-2", d: "70ms" },
  { x: "62px", y: "-215px", c: "#58CC02", s: "size-1.5", d: "25ms" },
  { x: "105px", y: "-165px", c: "#FFC700", s: "size-2", d: "80ms" },
  { x: "-76px", y: "-185px", c: "#1CB0F6", s: "size-1.5", d: "90ms" },
  { x: "18px", y: "-62px", c: "#F76703", s: "size-2", d: "30ms" },
  { x: "-148px", y: "-120px", c: "#58CC02", s: "size-1.5", d: "55ms" },
];

const RIGHT_DOTS = [
  { x: "132px", y: "-175px", c: "#58CC02", s: "size-2", d: "10ms" },
  { x: "92px", y: "-230px", c: "#F76703", s: "size-1.5", d: "30ms" },
  { x: "48px", y: "-150px", c: "#1CB0F6", s: "size-2", d: "50ms" },
  { x: "8px", y: "-245px", c: "#FFC700", s: "size-1.5", d: "5ms" },
  { x: "-38px", y: "-190px", c: "#58CC02", s: "size-2", d: "40ms" },
  { x: "-84px", y: "-135px", c: "#1CB0F6", s: "size-1.5", d: "65ms" },
  { x: "110px", y: "-92px", c: "#FFC700", s: "size-2", d: "45ms" },
  { x: "38px", y: "-80px", c: "#F76703", s: "size-1.5", d: "20ms" },
  { x: "-16px", y: "-115px", c: "#F76703", s: "size-2", d: "75ms" },
  { x: "-68px", y: "-210px", c: "#FFC700", s: "size-1.5", d: "25ms" },
  { x: "-112px", y: "-160px", c: "#58CC02", s: "size-2", d: "85ms" },
  { x: "72px", y: "-185px", c: "#1CB0F6", s: "size-1.5", d: "95ms" },
  { x: "-24px", y: "-60px", c: "#58CC02", s: "size-2", d: "35ms" },
  { x: "145px", y: "-122px", c: "#F76703", s: "size-1.5", d: "60ms" },
];

function ConfettiBurst({
  pieces,
  className,
}: {
  pieces: typeof LEFT_DOTS;
  className: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-16 z-30 ${className}`}
    >
      {pieces.map((piece, idx) => (
        <span
          key={idx}
          className={`demo-confetti absolute block rounded-full ${piece.s}`}
          style={
            {
              backgroundColor: piece.c,
              "--cf-x": piece.x,
              "--cf-y": piece.y,
              "--cf-r": "0deg",
              "--cf-d": piece.d,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function SceneLearn({
  stepId,
  mascotActive,
}: {
  stepId: DemoStepId;
  mascotActive: boolean;
}) {
  const isStep1 = stepId === "learn-step1" || stepId === "learn-step1-click";
  const selected =
    stepId === "learn-step2-select" ||
    stepId === "learn-step2-click" ||
    stepId === "learn-step2-correct" ||
    stepId === "learn-step2-next" ||
    stepId === "learn-close";
  const isCorrect =
    stepId === "learn-step2-correct" ||
    stepId === "learn-step2-next" ||
    stepId === "learn-close";
  const clickContinue = stepId === "learn-step1-click";
  const clickCheck = stepId === "learn-step2-click";
  const clickNext = stepId === "learn-step2-next";
  const clickClose = stepId === "learn-close";
  const progressScale = isStep1 ? 0.25 : isCorrect ? 0.65 : 0.5;
  const xpCount = isCorrect ? 5 : 0;

  return (
    <div className="demo-scene-in font-ui relative flex h-full flex-1 flex-col overflow-hidden bg-white">
      <div className="flex h-13 shrink-0 items-center justify-between gap-4 border-b border-[#EEF0F4] px-4 sm:px-6">
        <span
          data-demo-target="btn-close-learn"
          className={`inline-flex size-7 items-center justify-center rounded-full text-[#6B7280] transition-[scale,background-color] duration-150 ${
            clickClose ? "scale-90 bg-[#F3F4F6] text-brand-ink" : ""
          }`}
        >
          <X className="size-4" strokeWidth={2} />
        </span>

        <div className="flex max-w-md flex-1 flex-col items-center gap-1">
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEF0F4]">
            <div
              className="h-full w-full origin-left rounded-full bg-brand-orange transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ transform: `scaleX(${progressScale})` }}
            />
          </div>
          <span className="text-[10.5px] font-medium text-[#6B7280]">
            {isStep1 ? "Langkah 1 dari 4" : "Langkah 2 dari 4"}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7ED] px-2.5 py-1 text-[11.5px] font-bold text-[#EA580C] tabular-nums">
          <Zap className="size-3 fill-current" />
          {xpCount}
        </span>
      </div>

      {isStep1 ? (
        <div className="demo-scene-in mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-8">
          <h3 className="font-sans text-2xl font-bold tracking-tight text-brand-ink sm:text-[28px]">
            Apa itu fotosintesis?
          </h3>
          <p className="mt-3.5 text-[14px] leading-[1.7] text-[#4B5563] sm:text-[15px]">
            Tumbuhan mengubah{" "}
            <strong className="font-semibold text-brand-ink">
              cahaya, air, dan karbon dioksida
            </strong>{" "}
            menjadi glukosa dan oksigen. Prosesnya terjadi di daun, tepatnya di
            dalam kloroplas.
          </p>

          <div className="mt-7 flex justify-end">
            <span
              data-demo-target="btn-lanjut-1"
              className={`btn-tactile-orange-sm inline-flex h-10 items-center gap-1.5 rounded-full px-6 text-[13px] font-semibold text-white transition-[scale] duration-150 ${
                clickContinue ? "scale-95" : "scale-100"
              }`}
            >
              <span>Lanjut</span>
              <span className="opacity-80">↵</span>
            </span>
          </div>
        </div>
      ) : (
        <div className="demo-scene-in relative flex flex-1 flex-col justify-between">
          <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-6">
            <h3 className="font-sans text-xl font-bold tracking-tight text-brand-ink sm:text-2xl">
              Di bagian sel mana fotosintesis terjadi?
            </h3>

            <div className="mt-5 space-y-2.5">
              {OPTIONS.map((opt) => {
                const isTarget = opt.key === "2";
                const showGreen = isTarget && isCorrect;
                const showOrange = isTarget && selected && !isCorrect;
                return (
                  <div
                    key={opt.key}
                    data-demo-target={isTarget ? "opt-kloroplas" : undefined}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[13px] font-medium transition-colors duration-200 ${
                      showGreen
                        ? "border-brand-green bg-brand-green-soft text-brand-ink"
                        : showOrange
                          ? "border-brand-orange bg-[#FFF7ED] text-brand-ink"
                          : "border-[#E5E7EB] bg-white text-[#374151]"
                    }`}
                  >
                    <span
                      className={`inline-flex size-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold transition-colors duration-200 ${
                        showGreen
                          ? "bg-brand-green text-white"
                          : showOrange
                            ? "bg-brand-orange text-white"
                            : "bg-[#F3F4F6] text-[#6B7280]"
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span>{opt.label}</span>
                  </div>
                );
              })}
            </div>

            {!isCorrect && (
              <div className="mt-5 flex items-center justify-end gap-3">
                <span className="text-[11px] text-[#9CA3AF]">
                  1-4 untuk menjawab
                </span>
                <span
                  data-demo-target="btn-periksa"
                  className={`inline-flex h-9.5 items-center gap-1.5 rounded-full px-5 text-[12.5px] font-semibold transition-[scale,background-color,color] duration-150 ${
                    selected
                      ? clickCheck
                        ? "scale-95 bg-brand-orange-edge text-white"
                        : "bg-brand-orange text-white"
                      : "bg-[#E5E7EB] text-[#9CA3AF]"
                  }`}
                >
                  <span>Periksa</span>
                  <span className="opacity-80">↵</span>
                </span>
              </div>
            )}
          </div>

          {isCorrect && (
            <>
              <ConfettiBurst pieces={LEFT_DOTS} className="left-[18%]" />
              <ConfettiBurst pieces={RIGHT_DOTS} className="right-[18%]" />
            </>
          )}

          {isCorrect && (
            <div className="demo-scene-in relative z-20 flex items-center justify-between gap-3 border-t border-brand-green/40 bg-brand-green-soft px-5 py-3.5 sm:px-8">
              <div className="relative z-10 flex items-center gap-2.5">
                <MotionMascot
                  name="thumbsup"
                  active={mascotActive}
                  size={48}
                  className="size-10 shrink-0 sm:size-12"
                />
                <span className="text-[13.5px] font-bold text-brand-green-dark">
                  Mantap! +3 XP
                </span>
              </div>

              <span
                data-demo-target="btn-lanjut-2"
                className={`relative z-10 inline-flex h-9.5 items-center gap-1.5 rounded-full bg-brand-green px-5 text-[12.5px] font-semibold text-white shadow-[0_3px_0_0_#46a302] transition-[scale] duration-150 ${
                  clickNext ? "scale-95" : "scale-100"
                }`}
              >
                <span>Lanjut</span>
                <span className="opacity-85">↵</span>
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
