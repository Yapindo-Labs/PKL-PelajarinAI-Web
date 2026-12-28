import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaBannerSection() {
  return (
    <section
      id="mulai"
      aria-labelledby="cta-banner-heading"
      className="relative scroll-mt-20 px-5 pt-20 pb-8 sm:px-6 sm:pt-24 sm:pb-12 lg:px-5 lg:pt-28 lg:pb-14"
    >
      <div className="relative mx-auto w-full max-w-312">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 -left-5 z-20 h-7 w-24 -rotate-38 rounded-[2px] bg-[#FFD94A]/88 shadow-xs sm:-top-3.5 sm:-left-6 sm:h-8 sm:w-28"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 bottom-9 z-20 h-7 w-24 -rotate-38 rounded-[2px] bg-[#8AD0F5]/90 shadow-xs sm:-right-6 sm:bottom-11 sm:h-8 sm:w-28"
        />

        <div className="relative grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl bg-brand-orange px-7 py-12 shadow-[0_6px_0_0_#c45200,0_24px_48px_-24px_rgba(247,103,3,0.42)] sm:px-12 sm:py-14 lg:grid-cols-[1.28fr_0.72fr] lg:gap-8 lg:px-18 lg:py-17">
          <div className="relative z-10">
            <h2
              id="cta-banner-heading"
              className="font-sans text-[38px] leading-[1.06] font-bold tracking-tight text-white sm:text-[46px] lg:text-[56px]"
            >
              Mulai Rapikan Cara
              <br />
              Belajarmu Hari Ini
            </h2>

            <p className="font-ui mt-4.5 max-w-160 text-[15.5px] leading-[1.58] font-normal text-white/90 sm:text-[17.5px]">
              Coba susun materi pertamamu gratis dan rasakan alur belajar yang
              lebih ringan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5 sm:mt-9">
              <Link
                href="#fitur"
                className="font-sans inline-flex h-14.5 items-center gap-2.5 rounded-full border-2 border-brand-ink bg-white px-8 text-[16.5px] font-bold text-brand-ink shadow-[0_4px_0_0_#1a1a2e] transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[0_5px_0_0_#1a1a2e] active:translate-y-0.5 active:shadow-[0_2px_0_0_#1a1a2e]"
              >
                <span>Coba Paket Gratis</span>
                <ArrowRight className="size-4.5" strokeWidth={2.4} />
              </Link>

              <span className="font-handwriting inline-flex items-center gap-1 text-[24px] leading-none font-bold text-white/95 sm:text-[27px]">
                <span>tanpa kartu kredit</span>
                <svg
                  viewBox="0 0 22 22"
                  className="size-5 translate-y-0.5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4.5 11.5L9.2 16.5L17.5 5.5" />
                </svg>
              </span>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="relative flex size-60 items-center justify-center sm:size-68 lg:mr-2 lg:size-76">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-white/18"
              />

              <svg
                viewBox="0 0 280 280"
                className="pointer-events-none absolute -inset-6 size-[calc(100%+48px)]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M28 54L38 66"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M16 142L2 142"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M42 224L32 236"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M250 132L264 128"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M242 226L252 236"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M224 44l3.5 9.5 9.5 3.5-9.5 3.5-3.5 9.5-3.5-9.5-9.5-3.5 9.5-3.5L224 44Z"
                  fill="#FFD94A"
                />
                <circle cx="256" cy="186" r="3.5" fill="#FFD94A" />
                <circle cx="24" cy="202" r="3" fill="#FFD94A" />
              </svg>

              <Image
                src="/assets/mascot/kiko-celebrate.png"
                alt="Maskot Kiko melompat gembira"
                width={560}
                height={560}
                className="relative z-10 w-58 max-w-full object-contain select-none sm:w-66 lg:w-74"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
