import Image from "next/image";

interface ComparisonRow {
  label: string;
  othersHasIt?: boolean;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  { label: "Ringkas rekaman audio dan video belajar" },
  { label: "Penjelasan dalam bahasa Indonesia natural" },
  { label: "Catatan, kartu hafalan, dan kuis terintegrasi" },
  { label: "Paket fleksibel untuk pelajar dan mahasiswa" },
  { label: "Nyaman diakses dari ponsel", othersHasIt: true },
  { label: "Latihan soal bertahap per topik" },
];

function OrangeCheck() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="size-7.5 text-brand-orange sm:size-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="Tersedia"
    >
      <path d="M6.5 16.8c2.1 2.3 3.9 4.5 5.4 6.7 3.7-5.8 7.9-11.2 13.6-15.8" />
    </svg>
  );
}

function MutedCheck() {
  return (
    <svg
      viewBox="0 0 28 28"
      className="size-6 text-[#B8C0CC] sm:size-6.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="Tersedia"
    >
      <path d="M6 14.8c1.9 1.9 3.6 3.7 5 5.5 3.4-4.7 6.8-8.9 11-12.5" />
    </svg>
  );
}

function MutedCross() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 text-[#B8C0CC] sm:size-5.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      aria-label="Tidak tersedia"
    >
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  );
}

export function WhyPelajarinSection() {
  return (
    <section
      id="perbandingan"
      aria-labelledby="why-heading"
      className="relative w-full scroll-mt-20 bg-[#FFF3EB] px-5 py-22 sm:px-6 sm:py-26 lg:py-28"
    >
      <div className="mx-auto flex w-full max-w-228 flex-col items-center">
        <div className="text-center">
          <h2
            id="why-heading"
            className="font-sans text-[36px] leading-[1.12] font-bold tracking-tight text-brand-ink sm:text-[46px] lg:text-[50px]"
          >
            Kenapa pilih Pelajarin AI?
          </h2>

          <p className="font-handwriting mt-2.5 inline-flex items-center gap-1 text-[24px] leading-none font-bold text-brand-orange sm:text-[28px]">
            <span>lihat perbandingannya</span>
            <svg
              viewBox="0 0 18 22"
              className="size-4.5 translate-y-0.5 text-brand-orange sm:size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 3v15M4.5 14l4.5 4.5L13.5 14" />
            </svg>
          </p>
        </div>

        <div className="relative mt-11 w-full sm:mt-13">
          <Image
            src="/assets/mascot/kiko-thumbsup.png"
            alt="Maskot Kiko mengacungkan jempol"
            width={512}
            height={512}
            className="pointer-events-none absolute -top-16 -right-8 z-20 hidden w-32 rotate-1 object-contain select-none sm:block lg:-top-20 lg:-right-13 lg:w-36"
          />

          <div className="relative w-full rounded-[2px] bg-white px-6 py-7 shadow-[0_14px_34px_-16px_rgba(26,26,46,0.1)] sm:px-12 sm:py-9 lg:-rotate-[0.8deg] lg:px-14 lg:py-9.5">
            <div className="grid grid-cols-[1fr_72px_86px] items-center gap-x-2 border-b-[1.5px] border-brand-ink pb-3 sm:grid-cols-[1fr_110px_132px] sm:pb-3.5 lg:grid-cols-[1fr_120px_144px]">
              <span className="font-handwriting text-[22px] leading-none font-semibold text-brand-ink sm:text-[24px]">
                fitur
              </span>
              <span className="font-ui text-center text-[12.5px] font-medium text-brand-muted sm:text-[14.5px]">
                Cara biasa
              </span>
              <span className="font-sans text-center text-[14px] font-bold text-brand-ink sm:text-[16.5px]">
                Pelajarin AI
              </span>
            </div>

            <ul>
              {COMPARISON_ROWS.map((row, index) => {
                const isLast = index === COMPARISON_ROWS.length - 1;
                return (
                  <li
                    key={row.label}
                    className={`grid grid-cols-[1fr_72px_86px] items-center gap-x-2 py-4 sm:grid-cols-[1fr_110px_132px] sm:py-4.5 lg:grid-cols-[1fr_120px_144px] lg:py-5 ${
                      isLast ? "" : "border-b border-[#EEF0F4]"
                    }`}
                  >
                    <span className="font-sans pr-2 text-[14.5px] leading-snug font-semibold text-brand-ink sm:text-[16.5px] lg:text-[17.5px]">
                      {row.label}
                    </span>

                    <div className="flex items-center justify-center">
                      {row.othersHasIt ? <MutedCheck /> : <MutedCross />}
                    </div>

                    <div className="flex items-center justify-center">
                      <OrangeCheck />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
