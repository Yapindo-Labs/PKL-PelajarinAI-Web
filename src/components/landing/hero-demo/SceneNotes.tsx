import { ChevronDown, Download, Send } from "lucide-react";
import { MotionMascot } from "./MotionMascot";

export function SceneNotes({ mascotActive }: { mascotActive: boolean }) {
  return (
    <div className="demo-scene-in font-ui grid h-full flex-1 grid-cols-1 overflow-hidden bg-white lg:grid-cols-[1.25fr_0.75fr]">
      <div className="flex min-w-0 flex-col border-b border-[#EEF0F4] px-5 py-5 sm:px-7 lg:border-r lg:border-b-0">
        <div className="flex justify-end">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-ink">
            <Download className="size-3" strokeWidth={2} />
            <span>Ekspor PDF</span>
          </span>
        </div>

        <p className="mt-4 text-[12.5px] leading-[1.65] text-[#4B5563]">
          Fotosintesis adalah proses{" "}
          <strong className="font-semibold text-brand-ink">
            tumbuhan hijau, alga, dan beberapa bakteri
          </strong>{" "}
          mengubah energi cahaya menjadi energi kimia yang tersimpan dalam gula.
        </p>

        <blockquote className="mt-4 rounded-r-xl border-l-3 border-brand-orange bg-[#FFF7ED] px-3.5 py-2.5 text-[12px] font-medium text-brand-ink">
          Inti: cahaya + karbondioksida + air → glukosa + oksigen.
        </blockquote>

        <h3 className="font-sans mt-5 text-base font-bold text-brand-ink">
          1. Gambaran umum
        </h3>

        <div className="mt-2.5 overflow-x-auto rounded-xl border border-[#EEF0F4] bg-[#FAFBFD] px-3.5 py-2.5 text-center text-[11.5px] font-semibold text-brand-ink">
          6 CO₂ + 6 H₂O —(cahaya, klorofil)→ C₆H₁₂O₆ + 6 O₂
        </div>

        <ul className="mt-4 space-y-1.5 text-[12px] leading-relaxed text-[#4B5563]">
          <li>
            <strong className="font-semibold text-brand-ink">
              Bahan baku:
            </strong>{" "}
            karbon dioksida dan air.
          </li>
          <li>
            <strong className="font-semibold text-brand-ink">Hasil:</strong>{" "}
            glukosa dan oksigen.
          </li>
          <li>
            <strong className="font-semibold text-brand-ink">Syarat:</strong>{" "}
            cahaya matahari dan klorofil.
          </li>
        </ul>
      </div>

      <div className="hidden flex-col bg-[#FCFCFE] px-4 py-4 lg:flex">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-brand-ink">
            <span>Obrolan baru</span>
            <ChevronDown className="size-3 text-[#6B7280]" />
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <MotionMascot
            name="idle"
            active={mascotActive}
            size={68}
            className="size-15"
          />
          <p className="font-sans mt-2.5 text-base font-bold text-brand-ink">
            Hai, aku Kiko!
          </p>
          <p className="mt-1 max-w-52 text-[11px] leading-relaxed text-[#6B7280]">
            Aku bisa bantu kamu memahami catatan ini dan menjawab pertanyaan apa
            pun.
          </p>

          <div className="mt-4 flex w-full flex-col gap-1.5">
            <span className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-left text-[10.5px] font-medium text-[#4B5563]">
              Jelaskan konsep utama dari materi ini
            </span>
            <span className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-left text-[10.5px] font-medium text-[#4B5563]">
              Buat ringkasan singkat dari materi ini
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white py-1.5 pr-1.5 pl-3">
          <span className="truncate text-[11px] text-[#9CA3AF]">
            Tanya apa saja tentang materi...
          </span>
          <span className="inline-flex size-6.5 shrink-0 items-center justify-center rounded-lg bg-brand-orange text-white">
            <Send className="size-3" strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </div>
  );
}
