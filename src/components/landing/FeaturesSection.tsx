import Image from "next/image";
import { ArrowRight, Check, RotateCcw } from "lucide-react";

export function FeaturesSection() {
  return (
    <section
      id="fitur"
      aria-labelledby="fitur-heading"
      className="relative scroll-mt-0 px-5 py-24 sm:px-6 sm:py-26 lg:px-5"
    >
      <div className="mx-auto w-full max-w-335">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="feature-badge-matte font-ui inline-flex -rotate-2 items-center rounded-sm px-4.5 py-1.5 text-xs font-bold tracking-wider text-white uppercase">
            Fitur Utama
          </span>

          <h2
            id="fitur-heading"
            className="font-sans relative isolate mt-4.5 text-[34px] leading-[1.16] font-bold tracking-tight text-brand-ink sm:text-[42px] lg:text-5xl"
          >
            <span className="relative inline-block">
              <span className="relative z-10">Lengkap</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 82"
                preserveAspectRatio="none"
                className="pointer-events-none absolute top-[-18%] left-[-14%] z-0 h-[138%] w-[144%] -rotate-1 text-brand-orange"
                fill="none"
              >
                <path
                  d="M166 11C124 3 44 7 16 26C1 37 4 60 32 70C74 82 158 77 196 57C218 44 215 19 182 11C162 6 140 7 124 9"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>{" "}
            <span className="relative z-10">untuk Alur Belajarmu</span>
          </h2>

          <p className="font-ui mt-3.5 text-[15px] leading-relaxed font-normal text-brand-muted sm:text-base lg:text-[17px]">
            Semua alat bantu belajar tersedia di satu tempat agar waktumu lebih
            efisien.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-11 lg:grid-cols-[1fr_1fr_1.22fr] lg:gap-6">
          <article className="feature-tilt-summary relative lg:col-span-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-[47%] z-20 h-6.5 w-22 -translate-x-1/2 -rotate-2 rounded-xs bg-[#ffe066]/85 shadow-xs"
            />

            <div className="feature-summary-paper feature-card-shadow relative flex h-full flex-col overflow-hidden rounded-lg border border-black/5">
              <div aria-hidden="true" className="h-1.5 w-full bg-brand-orange" />

              <div className="flex flex-1 flex-col items-start justify-between gap-8 p-6 sm:flex-row sm:items-center sm:p-9 lg:px-10 lg:py-9">
                <div className="max-w-sm">
                  <span className="font-handwriting block text-[28px] leading-none font-bold text-[#f59e0b]">
                    01
                  </span>
                  <h3 className="font-sans mt-2 text-2xl font-bold tracking-tight text-brand-ink sm:text-[28px]">
                    Rangkuman Cepat
                  </h3>
                  <p className="font-ui mt-2.5 text-sm leading-[1.65] font-normal text-brand-muted sm:text-[15px]">
                    Padatkan modul tebal dan slide panjang menjadi poin inti
                    yang siap dibaca ulang dalam hitungan detik.
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="flex shrink-0 items-center gap-2.5 self-center sm:gap-5"
                >
                  <div className="relative h-25 w-18 sm:h-29 sm:w-23">
                    <div className="absolute inset-0 translate-x-2 -translate-y-1.5 rotate-2 rounded-sm border border-slate-300/80 bg-slate-50" />
                    <div className="absolute inset-0 translate-x-1 -translate-y-0.5 rotate-1 rounded-sm border border-slate-300/80 bg-white" />
                    <div className="relative flex h-full w-full flex-col justify-end rounded-sm border border-slate-300/80 bg-white px-1.5 pb-2.5 shadow-xs sm:px-2 sm:pb-3">
                      <span className="font-handwriting text-center text-[17px] leading-none font-semibold text-brand-ink sm:text-[19px]">
                        120 hal
                      </span>
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 46 26"
                    className="h-6 w-8 text-brand-ink sm:h-6.5 sm:w-11"
                    fill="none"
                  >
                    <path
                      d="M3 16C11 20 22 12 40 13"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M33 7.5L41 13L34 18.5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <div className="flex w-35 -rotate-2 flex-col gap-2 rounded-md border-[1.5px] border-brand-ink bg-white px-3 py-3 shadow-[2px_3px_0_#1a1a2e] sm:w-46 sm:gap-2.5 sm:px-4 sm:py-3.5">
                    <div className="font-handwriting flex items-center gap-1 text-[18px] leading-none font-bold text-brand-ink sm:text-xl">
                      <span>5 poin inti</span>
                      <Check className="size-3.5" strokeWidth={2.8} />
                    </div>
                    <div className="mt-0.5 h-2 w-11/12 rounded-full bg-[#ffd43b]" />
                    <div className="h-2 w-3/4 rounded-full bg-[#e2edf7]" />
                    <div className="h-2 w-5/6 rounded-full bg-[#ffd43b]" />
                    <div className="h-2 w-2/3 rounded-full bg-[#e2edf7]" />
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="feature-tilt-tutor relative cursor-default select-none lg:col-span-1 lg:row-span-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-1/2 z-20 h-6.5 w-22 -translate-x-1/2 rotate-2 rounded-xs bg-[#b4a7f5]/85 shadow-xs"
            />

            <div className="feature-card-dark-shadow relative flex h-full flex-col overflow-hidden rounded-lg bg-brand-ink p-7 sm:p-8 lg:p-9">
              <div>
                <span className="font-handwriting block text-[28px] leading-none font-bold text-brand-yellow">
                  02
                </span>
                <h3 className="font-sans mt-2 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                  Asisten Tanya Jawab
                </h3>
                <p className="font-ui mt-2.5 text-sm leading-[1.65] font-normal text-slate-300 sm:text-[15px]">
                  Bingung pada satu bab? Diskusikan langsung bersama Kiko kapan
                  saja sampai benar-benar paham.
                </p>
              </div>

              <div className="mt-auto flex flex-col">
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative mt-6 mb-2 flex flex-col items-center justify-center py-2"
                >
                  <div className="flex w-fit flex-col items-center">
                    <span className="font-handwriting relative z-20 mb-1 translate-x-6 -rotate-2 text-[20px] leading-none font-bold text-[#f7d86a] sm:translate-x-8 sm:text-[21px]">
                      ayo bahas pelan-pelan!
                    </span>

                    <div className="relative flex size-44 items-center justify-center sm:size-48">
                      <div className="absolute size-36 translate-y-1.5 rounded-full bg-[#2a284e]/55 sm:size-38" />
                      <Image
                        src="/assets/mascot/kiko-books.png"
                        alt=""
                        width={512}
                        height={512}
                        loading="eager"
                        draggable={false}
                        className="relative z-10 size-42 object-contain select-none sm:size-46"
                      />
                    </div>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none flex flex-col gap-3.5"
                >
                  <div className="font-ui ml-auto max-w-[92%] truncate rounded-2xl rounded-br-xs bg-brand-orange px-5 py-2.5 text-[13px] font-medium text-white shadow-xs">
                    Bisa jelaskan beda mitosis &amp; meiosis?
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Image
                      src="/assets/mascot/kiko-head.png"
                      alt=""
                      width={256}
                      height={256}
                      draggable={false}
                      className="size-8.5 shrink-0 object-contain select-none"
                    />
                    <div className="font-ui flex-1 rounded-2xl rounded-bl-xs border border-white/8 bg-[#282b44] px-4 py-3 text-[13px] leading-snug text-slate-100">
                      Bisa! Mitosis menghasilkan 2 sel
                      <br />
                      identik, sedangkan meiosis{" "}
                      <span className="whitespace-nowrap">4 sel...</span>
                    </div>
                  </div>

                  <div className="mt-1 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#1f2238] py-1.5 pr-1.5 pl-4">
                    <span className="font-ui truncate text-[13px] text-slate-400">
                      Tulis pertanyaan tentang catatan...
                    </span>
                    <span className="inline-flex size-8.5 shrink-0 items-center justify-center rounded-lg bg-brand-yellow text-brand-ink">
                      <ArrowRight className="size-4" strokeWidth={2.4} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="feature-tilt-flashcard relative lg:col-span-1">
            <div className="feature-card-shadow flex h-full flex-col overflow-hidden rounded-lg border border-black/5 bg-white">
              <div aria-hidden="true" className="h-1.5 w-full bg-brand-blue" />

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="flex h-36 cursor-default items-center justify-center gap-3 py-4 sm:gap-4"
                >
                  <div className="relative">
                    <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-md border border-[#9bd8fb] bg-[#e6f7ff]" />

                    <div className="relative flex h-25 w-42 -rotate-1 items-center justify-center rounded-md border-[1.5px] border-brand-ink bg-white px-3 text-center shadow-[2px_3px_0_#1a1a2e] sm:h-26 sm:w-46">
                      <span className="font-handwriting text-[28px] leading-none font-bold text-brand-ink">
                        Osmosis?
                      </span>
                    </div>
                  </div>

                  <div className="font-handwriting mt-1 flex -rotate-3 items-center gap-1 text-[19px] font-bold text-brand-blue">
                    <span>cek</span>
                    <RotateCcw className="size-3.5" strokeWidth={2.3} />
                  </div>
                </div>

                <div className="mt-4">
                  <span className="font-handwriting block text-[28px] leading-none font-bold text-brand-blue">
                    03
                  </span>
                  <h3 className="font-sans mt-2 text-2xl font-bold tracking-tight text-brand-ink sm:text-[26px]">
                    Kartu Hafalan
                  </h3>
                  <p className="font-ui mt-2 text-sm leading-[1.65] font-normal text-brand-muted sm:text-[15px]">
                    Latih ingatan istilah penting secara bertahap lewat pola
                    pengulangan berkala.
                  </p>
                </div>
              </div>
            </div>
          </article>

          <article className="feature-tilt-quiz relative lg:col-span-1">
            <div className="feature-card-shadow flex h-full flex-col overflow-hidden rounded-lg border border-black/5 bg-white">
              <div aria-hidden="true" className="h-1.5 w-full bg-brand-green" />

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="flex h-36 flex-col justify-center gap-2.5 py-2"
                >
                  <div className="flex items-center gap-2.5 rounded-lg border border-brand-green/80 bg-brand-green-soft px-4 py-2.5">
                    <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-green text-white">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    <span className="font-ui text-sm font-semibold text-brand-ink">
                      v = s / t
                    </span>
                    <span className="font-handwriting ml-0.5 -rotate-3 text-[19px] leading-none font-bold text-brand-green-dark">
                      tepat!
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-lg border border-brand-border bg-white px-4 py-2.5">
                    <span className="size-5 shrink-0 rounded-full border border-slate-300" />
                    <span className="font-ui text-sm font-normal text-brand-muted">
                      v = s + t
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <span className="font-handwriting block text-[28px] leading-none font-bold text-brand-green">
                    04
                  </span>
                  <h3 className="font-sans mt-2 text-2xl font-bold tracking-tight text-brand-ink sm:text-[26px]">
                    Latihan Soal
                  </h3>
                  <p className="font-ui mt-2 text-sm leading-[1.65] font-normal text-brand-muted sm:text-[15px]">
                    Ukur seberapa paham dirimu lewat kuis pilihan ganda yang
                    tersusun dari catatan sendiri.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
