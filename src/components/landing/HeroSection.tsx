import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex flex-col items-start justify-start overflow-x-clip bg-transparent px-5 pt-26 pb-10 sm:items-center sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-start text-left sm:items-center sm:text-center">
        <h1 className="text-[42px] leading-12 font-bold tracking-tight text-brand-ink sm:text-[56px] sm:leading-[1.12] lg:text-[68px] lg:leading-[1.12]">
          Belajar Lebih
          <br className="sm:hidden" /> Ringkas
          <br className="hidden sm:block" /> Dalam
          <br className="sm:hidden" />{" "}
          <span className="relative isolate inline-block px-2 whitespace-nowrap sm:px-3">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-0.5 top-[24%] bottom-[10%] z-0 rounded-md bg-brand-highlighter"
            />

            <span className="relative z-10 text-brand-ink">1 Sesi</span>

            <svg
              aria-hidden="true"
              viewBox="0 0 220 20"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -bottom-3 left-0 z-10 h-3 w-[106%] -rotate-1 text-brand-orange sm:-bottom-3.5 sm:h-4"
              fill="none"
            >
              <path
                d="M3 12 C40 4 80 16 120 8 S190 6 216 11"
                stroke="currentColor"
                strokeWidth={4}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </span>
        </h1>

        <p className="font-ui mt-5 w-full text-lg leading-7 font-normal text-brand-muted sm:mt-6 sm:max-w-3xl sm:leading-7.5">
          Rapikan materi kuliah maupun sekolah dengan bantuan AI.
          <br className="hidden sm:inline" /> Unggah berkasmu, lalu dapatkan
          catatan inti, kartu hafalan, dan latihan soal.
        </p>

        <div className="relative mt-7 flex w-full flex-col items-start sm:mt-8 sm:w-auto sm:items-center">
          <Link
            href="#fitur"
            className="btn-tactile-orange font-ui group inline-flex h-15 w-full items-center justify-center gap-2 rounded-full px-6 text-[19px] font-medium tracking-normal text-white sm:w-auto"
          >
            <span>Coba Sekarang</span>
            <ArrowRight
              className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.2}
            />
          </Link>

          <div className="pointer-events-none mt-3.5 flex w-full flex-col items-center sm:absolute sm:-top-2.5 sm:left-[calc(100%+10px)] sm:mt-0 sm:w-56 sm:items-start">
            <svg
              aria-hidden="true"
              viewBox="0 0 140 62"
              className="hidden h-13 w-32 text-brand-orange sm:block"
              fill="none"
            >
              <path
                d="M122 48C108 12 68 4 46 21C37 28 50 38 58 28C66 18 44 10 12 28"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17 18L12 28L23.5 29"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <p className="font-handwriting w-full -rotate-3 text-center text-[19px] leading-tight font-bold sm:-mt-3 sm:w-auto sm:-rotate-6 sm:pl-3 sm:text-left sm:text-[22px] sm:leading-[1.06]">
              <span className="text-brand-ink">mulai gratis,</span>
              <br className="hidden sm:block" />{" "}
              <span className="text-brand-ink sm:text-brand-orange">
                tanpa ribet daftar kartu!
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
