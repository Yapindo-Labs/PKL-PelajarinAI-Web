import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";

interface AuthShellProps {
  children: ReactNode;
  asideNote: string;
  asideTitle: string;
  asideDescription: string;
  asidePoints: string[];
  mascotSrc: string;
  mascotAlt: string;
}

export function AuthShell({
  children,
  asideNote,
  asideTitle,
  asideDescription,
  asidePoints,
  mascotSrc,
  mascotAlt,
}: AuthShellProps) {
  return (
    <div className="font-ui relative min-h-screen overflow-x-clip bg-white text-brand-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -top-[16%] -left-[10%] size-[52vh] rounded-full blur-3xl"
          style={{ backgroundColor: "rgb(247, 103, 3)", opacity: 0.1 }}
        />
        <div
          className="absolute top-[18%] -right-[10%] size-[48vh] rounded-full blur-3xl"
          style={{ backgroundColor: "rgb(28, 176, 246)", opacity: 0.09 }}
        />
        <div
          className="absolute -bottom-[18%] left-[30%] size-[44vh] rounded-full blur-3xl"
          style={{ backgroundColor: "rgb(255, 199, 0)", opacity: 0.08 }}
        />
      </div>

      <header className="relative z-10 mx-auto flex h-17 w-full max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/40"
        >
          <Image
            src="/assets/brand/logo.svg"
            alt=""
            width={28}
            height={28}
            unoptimized
            className="size-7 shrink-0 object-contain"
          />
          <span className="font-sans text-lg font-bold tracking-[-0.01em] text-brand-ink sm:text-xl">
            Pelajarin AI
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13.5px] font-medium text-brand-muted transition-colors hover:bg-black/5 hover:text-brand-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/40"
        >
          <ArrowLeft className="size-3.5" strokeWidth={2} />
          <span className="hidden sm:inline">Kembali ke beranda</span>
          <span className="sm:hidden">Beranda</span>
        </Link>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-5xl items-center px-4 pt-4 pb-12 sm:px-6 sm:pt-8 sm:pb-16">
        <div className="relative w-full">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 left-10 z-20 hidden h-6 w-22 -rotate-2 rounded-xs bg-[#ffe066]/90 shadow-xs md:block"
          />

          <div className="grid w-full grid-cols-1 overflow-hidden rounded-3xl border border-brand-border bg-white shadow-[0_22px_54px_-24px_rgba(26,26,46,0.16)] md:grid-cols-[0.92fr_1.08fr]">
            <aside className="hidden flex-col justify-between bg-[#FFF3EB] p-8 md:flex lg:p-10">
              <div>
                <p className="font-handwriting text-[26px] leading-none font-bold text-brand-orange">
                  {asideNote}
                </p>
                <h2 className="font-sans mt-3 text-[28px] leading-[1.14] font-bold tracking-tight text-brand-ink lg:text-[32px]">
                  {asideTitle}
                </h2>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-brand-muted">
                  {asideDescription}
                </p>

                <ul className="mt-6 space-y-3">
                  {asidePoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] leading-snug text-brand-ink"
                    >
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-orange text-white">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex justify-center">
                <Image
                  src={mascotSrc}
                  alt={mascotAlt}
                  width={512}
                  height={512}
                  preload
                  className="w-44 max-w-full object-contain select-none lg:w-52"
                />
              </div>
            </aside>

            <section className="min-w-0 p-5 sm:p-8 lg:p-10">{children}</section>
          </div>
        </div>
      </main>
    </div>
  );
}
