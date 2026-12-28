import { Check, Pencil, Plus, RotateCcw, Users } from "lucide-react";
import type { DemoStepId } from "./timeline";

const QUIZ_OPTIONS = [
  { key: "A", label: "Oksigen dan glukosa" },
  { key: "B", label: "Karbon dioksida dan air" },
  { key: "C", label: "Nitrogen dan air" },
  { key: "D", label: "Pati dan oksigen" },
];

const RATINGS = [
  {
    id: "lagi",
    key: "1",
    label: "Lagi",
    sub: "1m",
    className: "bg-[#EF4444] text-white shadow-[0_3px_0_0_#DC2626]",
  },
  {
    id: "sulit",
    key: "2",
    label: "Sulit",
    sub: "6m",
    className: "bg-[#F97316] text-white shadow-[0_3px_0_0_#EA580C]",
  },
  {
    id: "bagus",
    key: "3",
    label: "Bagus",
    sub: "10m",
    className: "bg-[#3B82F6] text-white shadow-[0_3px_0_0_#2563EB]",
  },
  {
    id: "mudah",
    key: "4",
    label: "Mudah",
    sub: "4h",
    className: "bg-brand-green text-white shadow-[0_3px_0_0_#46a302]",
  },
];

export function SceneQuiz({ stepId }: { stepId: DemoStepId }) {
  const isSelected =
    stepId === "quiz-select" ||
    stepId === "quiz-checked" ||
    stepId === "quiz-goto-flashcard" ||
    stepId === "quiz-click-flashcard";
  const isChecked =
    stepId === "quiz-checked" ||
    stepId === "quiz-goto-flashcard" ||
    stepId === "quiz-click-flashcard";

  return (
    <div className="demo-scene-in font-ui flex h-full flex-1 flex-col overflow-hidden bg-white">
      <div className="flex h-full flex-1 flex-col px-5 py-5 sm:px-8">
        <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-2 border-b border-[#EEF0F4] pb-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#F3F4F6] px-2.5 py-1 text-[11px] font-bold text-brand-ink tabular-nums">
              1 / 8
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] px-2.5 py-1 text-[11px] font-medium text-[#4B5563]">
              <Plus className="size-3" />
              <span>Quiz Baru</span>
            </span>
            <span className="hidden items-center gap-1 rounded-lg border border-[#E5E7EB] px-2.5 py-1 text-[11px] font-medium text-[#4B5563] sm:inline-flex">
              <RotateCcw className="size-3" />
              <span>Ulangi Quiz</span>
            </span>
            <span className="hidden items-center gap-1 rounded-lg border border-[#E5E7EB] px-2.5 py-1 text-[11px] font-medium text-[#4B5563] sm:inline-flex">
              <Pencil className="size-3" />
              <span>Edit</span>
            </span>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange px-3 py-1 text-[10.5px] font-bold text-white">
            <Users className="size-3" />
            <span>MABAR</span>
          </span>
        </div>

        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-5">
          <h3 className="font-sans text-xl font-bold tracking-tight text-brand-ink sm:text-2xl">
            Bahan baku fotosintesis adalah...
          </h3>

          <div className="mt-5 space-y-2.5">
            {QUIZ_OPTIONS.map((opt) => {
              const target = opt.key === "B";
              return (
                <div
                  key={opt.key}
                  data-demo-target={target ? "quiz-opt-b" : undefined}
                  className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[13px] font-medium transition-colors duration-200 ${
                    target && isChecked
                      ? "border-brand-green bg-brand-green-soft text-brand-ink"
                      : target && isSelected
                        ? "border-brand-orange bg-[#FFF7ED] text-brand-ink"
                        : "border-[#E5E7EB] bg-white text-[#374151]"
                  }`}
                >
                  <span
                    className={`inline-flex size-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold transition-colors duration-200 ${
                      target && isChecked
                        ? "bg-brand-green text-white"
                        : target && isSelected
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

          <div className="mt-5 flex justify-end">
            <span
              data-demo-target="quiz-check"
              className={`inline-flex h-9.5 items-center gap-1.5 rounded-full px-5 text-[12.5px] font-semibold transition-[scale,background-color,color] duration-150 ${
                isSelected
                  ? stepId === "quiz-checked"
                    ? "scale-95 bg-brand-orange text-white"
                    : "bg-brand-orange text-white"
                  : "bg-[#E5E7EB] text-[#9CA3AF]"
              }`}
            >
              <span>Periksa jawaban</span>
              <Check className="size-3.5" strokeWidth={2.5} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SceneFlashcard({ stepId }: { stepId: DemoStepId }) {
  const flipped =
    stepId === "flashcard-back" || stepId === "flashcard-click-rate";
  const clickRate = stepId === "flashcard-click-rate";

  return (
    <div className="demo-scene-in font-ui flex h-full flex-1 flex-col overflow-hidden bg-white">
      <div className="flex h-full flex-1 flex-col px-5 py-5 sm:px-8">
        <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-2 border-b border-[#EEF0F4] pb-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#F3F4F6] px-2.5 py-1 text-[11px] font-bold text-brand-ink tabular-nums">
              1 / 7
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] px-2.5 py-1 text-[11px] font-medium text-[#4B5563]">
              <Plus className="size-3" />
              <span>Buat ulang</span>
            </span>
            <span className="hidden items-center gap-1 rounded-lg border border-[#E5E7EB] px-2.5 py-1 text-[11px] font-medium text-[#4B5563] sm:inline-flex">
              <RotateCcw className="size-3" />
              <span>Ulangi</span>
            </span>
            <span className="hidden items-center gap-1 rounded-lg border border-[#E5E7EB] px-2.5 py-1 text-[11px] font-medium text-[#4B5563] sm:inline-flex">
              <span>Kelola</span>
            </span>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center py-5">
          <div
            data-demo-target="flashcard-card"
            className="h-52 w-full sm:h-56"
            style={{ perspective: "1100px" }}
          >
            <div
              className="relative h-full w-full transform-3d transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-[#ECE5D5] bg-[#FAF6EE] px-6 text-center shadow-[0_14px_30px_-18px_rgba(26,26,46,0.16)] backface-hidden">
                <span className="text-[10.5px] font-bold tracking-[0.14em] text-[#9CA3AF] uppercase">
                  Pertanyaan
                </span>
                <p className="font-sans mt-3 text-xl font-bold tracking-tight text-brand-ink sm:text-2xl">
                  Apa bahan baku fotosintesis?
                </p>
              </div>

              <div
                className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-[#ECE5D5] bg-[#FAF6EE] px-6 text-center shadow-[0_14px_30px_-18px_rgba(26,26,46,0.16)] backface-hidden"
                style={{ transform: "rotateY(180deg)" }}
              >
                <span className="text-[10.5px] font-bold tracking-[0.14em] text-brand-orange uppercase">
                  Jawaban
                </span>
                <p className="font-sans mt-3 text-xl font-bold tracking-tight text-brand-ink sm:text-2xl">
                  Karbon dioksida, air, dan cahaya.
                </p>
              </div>
            </div>
          </div>

          <div
            className={`mt-5 w-full transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
              flipped
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2.5 opacity-0"
            }`}
          >
            <div className="grid w-full grid-cols-4 gap-2">
              {RATINGS.map((rating, idx) => (
                <div
                  key={rating.id}
                  data-demo-target={
                    rating.id === "mudah" ? "flashcard-mudah" : undefined
                  }
                  className={`flex flex-col items-center justify-center rounded-xl px-2 py-2 transition-[scale] duration-150 ${
                    rating.className
                  } ${idx === 3 && clickRate ? "scale-95" : "scale-100"}`}
                >
                  <span className="text-[12px] font-bold leading-tight">
                    {rating.label}
                  </span>
                  <span className="text-[10px] opacity-90">{rating.sub}</span>
                  <span className="mt-1 inline-flex size-4 items-center justify-center rounded bg-white/25 text-[9px] font-bold leading-none">
                    {rating.key}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-3 text-center text-[11px] text-[#9CA3AF]">
              Tekan 1–4 untuk menilai
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
