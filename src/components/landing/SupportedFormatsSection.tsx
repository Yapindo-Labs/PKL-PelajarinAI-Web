import { FileText, Mic, Video } from "lucide-react";

interface FormatFolder {
  title: string;
  subtitle: string;
  accent: string;
  bg: string;
  borderColor: string;
  tiltClass: string;
  kind: "doc" | "audio" | "video" | "youtube";
}

const FORMAT_FOLDERS: FormatFolder[] = [
  {
    title: "Dokumen",
    subtitle: "PDF, DOCX, PPTX",
    accent: "#F46904",
    bg: "#FFF3EB",
    borderColor: "rgba(244, 105, 4, 0.35)",
    tiltClass: "lg:-rotate-2",
    kind: "doc",
  },
  {
    title: "Audio",
    subtitle: "MP3, WAV, M4A",
    accent: "#1CB0F6",
    bg: "#E8F6FF",
    borderColor: "rgba(28, 176, 246, 0.42)",
    tiltClass: "lg:rotate-[1.2deg]",
    kind: "audio",
  },
  {
    title: "Video",
    subtitle: "MP4, MOV",
    accent: "#8B7AEA",
    bg: "#F0EDFE",
    borderColor: "rgba(139, 122, 234, 0.4)",
    tiltClass: "lg:-rotate-[1.2deg]",
    kind: "video",
  },
  {
    title: "Tautan",
    subtitle: "Video Publik",
    accent: "#F04444",
    bg: "#FEF2F2",
    borderColor: "rgba(240, 68, 68, 0.38)",
    tiltClass: "lg:rotate-[1.8deg]",
    kind: "youtube",
  },
];

function FormatIcon({ kind, color }: { kind: FormatFolder["kind"]; color: string }) {
  if (kind === "doc") {
    return (
      <FileText
        className="size-7 sm:size-8"
        style={{ color }}
        strokeWidth={1.9}
      />
    );
  }
  if (kind === "audio") {
    return (
      <Mic
        className="size-7 sm:size-8"
        style={{ color }}
        strokeWidth={1.9}
      />
    );
  }
  if (kind === "video") {
    return (
      <Video
        className="size-7 sm:size-8"
        style={{ color }}
        strokeWidth={1.9}
      />
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-7 sm:size-8"
      style={{ color }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="M10.2 9.4L15 12l-4.8 2.6V9.4Z" />
    </svg>
  );
}

export function SupportedFormatsSection() {
  return (
    <section
      aria-labelledby="formats-heading"
      className="relative px-5 pt-20 pb-24 sm:px-6 sm:pt-28 sm:pb-28 lg:px-5 lg:pt-32 lg:pb-32"
    >
      <div className="mx-auto grid w-full max-w-310 grid-cols-1 items-center gap-12 lg:grid-cols-[0.68fr_1.32fr] lg:gap-8">
        <div>
          <h2
            id="formats-heading"
            className="font-sans text-[42px] leading-[1.06] font-bold tracking-tight text-brand-ink sm:text-[48px] lg:text-[56px]"
          >
            Banyak
            <br />
            Format
            <br />
            Didukung
          </h2>

          <p className="font-ui mt-4 max-w-85 text-[16px] leading-[1.52] font-normal text-brand-muted sm:text-[18px]">
            Masukkan materi dari file apa pun, biar kami susun jadi rapi.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 sm:gap-5 lg:gap-5.5">
          {FORMAT_FOLDERS.map((folder) => (
            <article
              key={folder.title}
              style={{
                backgroundColor: folder.bg,
                borderColor: folder.borderColor,
              }}
              className={`relative rounded-tr-xl rounded-b-xl border px-5 pt-6.5 pb-6 shadow-[0_10px_24px_-16px_rgba(26,26,46,0.1)] transition-[translate,rotate,box-shadow] duration-260 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[0_18px_32px_-16px_rgba(26,26,46,0.16)] sm:px-6 sm:pt-7 sm:pb-6.5 ${folder.tiltClass}`}
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: folder.accent }}
                className="pointer-events-none absolute -top-3 -left-px h-3.5 w-[44%] rounded-t-[7px]"
              />

              <FormatIcon kind={folder.kind} color={folder.accent} />

              <h3 className="font-sans mt-4.5 text-[18px] leading-tight font-bold text-brand-ink sm:text-[20px]">
                {folder.title}
              </h3>
              <p className="font-ui mt-1 text-[13px] font-normal text-brand-muted sm:text-[14px]">
                {folder.subtitle}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
