import {
  ArrowUp,
  FileAudio,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  Mic,
  Presentation,
  Upload,
  X,
} from "lucide-react";
import { MotionMascot } from "./MotionMascot";
import { UPLOAD_FILES, type DemoStepId } from "./timeline";

const NOTE_TABS = ["Semua", "Dokumen", "Slide", "Audio", "YouTube"];

const FORMAT_CHIPS = [
  { label: "PDF", icon: FileText, color: "#EF4444" },
  { label: "DOCX", icon: FileText, color: "#2563EB" },
  { label: "PPTX", icon: Presentation, color: "#F97316" },
  { label: "XLSX", icon: FileSpreadsheet, color: "#16A34A" },
  { label: "Gambar", icon: FileImage, color: "#10B981" },
  { label: "Audio", icon: FileAudio, color: "#0EA5E9" },
  { label: "Video", icon: FileVideo, color: "#6366F1" },
];

const FILE_ICONS = [FileText, Presentation, FileAudio, FileVideo, FileImage];

export function SceneHome({
  stepId,
  mascotActive,
}: {
  stepId: DemoStepId;
  mascotActive: boolean;
}) {
  const showDropzone =
    stepId === "home-dropzone" || stepId === "home-drag-files";
  const showFiles =
    stepId === "home-files-listed" || stepId === "home-click-send";
  const clickUpload = stepId === "home-click-upload";
  const clickSend = stepId === "home-click-send";
  const placeholder =
    stepId === "home-idle"
      ? "Rangkum bab tentang Perang Dunia II"
      : "Buat pelajaran dari materi kalkulus";

  return (
    <div className="demo-scene-in relative flex h-full flex-col overflow-hidden bg-white">
      <div className="flex flex-1 flex-col items-center justify-center px-4 pt-5 pb-6 sm:px-8">
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <MotionMascot
            name="idle"
            active={mascotActive}
            size={84}
            className="size-15 shrink-0 sm:size-19"
          />
          <h3 className="font-sans text-xl leading-tight font-bold tracking-tight text-brand-ink sm:text-[30px]">
            Mau belajar apa hari ini?
          </h3>
        </div>

        <div className="font-ui mt-5 w-full max-w-xl rounded-2xl border border-brand-border bg-white p-3 shadow-[0_8px_28px_-14px_rgba(26,26,46,0.12)] sm:p-4">
          {showDropzone && (
            <div
              data-demo-target="dropzone-center"
              className="demo-scene-in mb-3 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#38BDF8] bg-[#F0F9FF]/75 px-4 py-5 text-center sm:py-6"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7]">
                <Upload className="size-4" strokeWidth={2} />
              </span>
              <p className="mt-2.5 text-[12.5px] font-medium text-brand-ink sm:text-[13px]">
                Lepas file di sini, atau{" "}
                <span className="font-semibold text-[#0284C7]">
                  klik untuk pilih
                </span>
              </p>
              <p className="mt-1 text-[10px] text-[#6B7280] sm:text-[10.5px]">
                Maks 5 file · dokumen 100 MB · gambar 25 MB · audio/video maks 4
                jam
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                {FORMAT_CHIPS.map((fmt) => {
                  const Icon = fmt.icon;
                  return (
                    <span
                      key={fmt.label}
                      className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-1.5 py-0.5 text-[9.5px] font-semibold text-[#475569]"
                    >
                      <Icon
                        className="size-2.5 shrink-0"
                        style={{ color: fmt.color }}
                        strokeWidth={2.2}
                      />
                      <span>{fmt.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {showFiles && (
            <div className="mb-3 space-y-1.5">
              {UPLOAD_FILES.map((file, idx) => {
                const Icon = FILE_ICONS[idx] ?? FileText;
                return (
                  <div
                    key={file.name}
                    className="demo-file-in flex items-center justify-between gap-2 rounded-xl border border-[#EEF0F4] bg-[#FAFBFD] px-3 py-1.5"
                    style={{ animationDelay: `${idx * 30}ms` }}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        className="size-3.5 shrink-0"
                        style={{ color: file.color }}
                        strokeWidth={2}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[11.5px] font-semibold text-brand-ink">
                          {file.name}
                        </p>
                        <p className="text-[10px] text-[#8A90A2]">
                          {file.size}
                        </p>
                      </div>
                    </div>
                    <X className="size-3 shrink-0 text-[#9CA3AF]" />
                  </div>
                );
              })}
            </div>
          )}

          {!showDropzone && !showFiles && (
            <div className="px-1.5 pt-1 pb-5 text-[13px] text-[#9CA3AF] sm:text-[14px]">
              {placeholder}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#4B5563]">
                <Mic className="size-3 text-[#10B981]" strokeWidth={2} />
                <span>Rekam</span>
              </span>
              <span
                data-demo-target="btn-unggah"
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-[scale,background-color,border-color] duration-150 ${
                  clickUpload
                    ? "scale-95 border-[#38BDF8] bg-[#E0F2FE] text-[#0284C7]"
                    : showDropzone || showFiles
                      ? "border-[#7DD3FC] bg-[#F0F9FF] text-[#0284C7]"
                      : "border-[#E5E7EB] bg-white text-[#4B5563]"
                }`}
              >
                <Upload className="size-3 text-[#0284C7]" strokeWidth={2} />
                <span>Unggah</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#4B5563]">
                <svg
                  viewBox="0 0 24 24"
                  className="size-3.5 text-[#EF4444]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8l5.2 3.2-5.2 3.2Z" />
                </svg>
                <span>YouTube</span>
              </span>
            </div>

            <span
              data-demo-target="btn-send"
              className={`inline-flex size-8 items-center justify-center rounded-full transition-[scale,background-color] duration-150 ${
                showFiles
                  ? clickSend
                    ? "scale-95 bg-brand-orange-edge text-white"
                    : "bg-brand-orange text-white"
                  : "bg-[#FFF1E6] text-[#FDBA74]"
              }`}
            >
              <ArrowUp className="size-4" strokeWidth={2.4} />
            </span>
          </div>
        </div>

        <div className="font-ui mt-6 w-full max-w-xl">
          <p className="text-[13px] font-bold text-brand-ink">Catatan</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {NOTE_TABS.map((tab, index) => (
              <span
                key={tab}
                className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                  index === 0
                    ? "border border-[#FDBA74] bg-[#FFF7ED] text-[#EA580C]"
                    : "border border-[#EEF0F4] bg-white text-[#6B7280]"
                }`}
              >
                {tab}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
