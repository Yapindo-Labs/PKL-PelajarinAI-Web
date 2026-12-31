"use client";

import Image from "next/image";
import { useState } from "react";
import { FAQ_ITEMS } from "@/data/faq";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 px-5 pt-24 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-5"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[340px_1fr] lg:gap-12 xl:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id="faq-heading"
            className="font-sans text-[40px] leading-[1.06] font-bold tracking-tight text-brand-ink sm:text-[46px] lg:text-[52px]"
          >
            Tanya
            <br />
            Jawab
          </h2>

          <p className="font-ui mt-4 max-w-64 text-[15px] leading-relaxed font-normal text-[#5D6275] sm:text-[15.5px]">
            Ringkasan pertanyaan yang paling sering ditanyakan sebelum mulai
          </p>

          <a
            href="#fitur"
            className="font-handwriting mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[21px] leading-tight font-bold text-[#E6680C] transition-transform duration-200 hover:translate-x-0.5 sm:text-[23px]"
          >
            <span>penasaran? lihat fitur di atas</span>
            <span aria-hidden="true">→</span>
          </a>

          <a
            href="mailto:halo@pelajarin-demo.id"
            className="relative mt-7 flex w-fit max-w-full cursor-pointer -rotate-3 items-center gap-4 rounded-xs bg-[#E4DEFB] px-6 py-4.5 shadow-[0_14px_30px_-14px_rgba(26,26,46,0.22)] transition-transform duration-200 hover:-rotate-1 sm:mt-8 sm:px-7 sm:py-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 left-1/2 h-4.5 w-14 -translate-x-1/2 rotate-1 rounded-xs bg-white/75 shadow-xs"
            />
            <Image
              src="/assets/mascot/kiko-head.png"
              alt=""
              width={256}
              height={256}
              className="size-12.5 shrink-0 object-contain select-none"
            />
            <div className="min-w-0">
              <p className="font-handwriting text-[22px] leading-tight font-bold text-brand-ink sm:text-2xl">
                Butuh bantuan?
              </p>
              <p className="font-ui mt-0.5 text-[13px] font-medium text-[#2A2D48]">
                halo@pelajarin-demo.id
              </p>
            </div>
          </a>
        </div>

        <div className="border-t-2 border-brand-ink">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <div key={item.id} className="border-b border-brand-border">
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 text-left transition-[padding] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen
                        ? "pt-5 pb-2.5 sm:pt-5.5 sm:pb-3"
                        : "py-5 sm:py-5.5"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-6 sm:gap-9">
                      <span
                        className={`font-handwriting w-9 shrink-0 text-2xl leading-none font-bold transition-colors duration-250 motion-reduce:transition-none sm:text-[26px] ${
                          isOpen ? "text-brand-orange" : "text-[#5D6275]"
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className="font-ui text-[16.5px] leading-snug font-semibold text-brand-ink sm:text-[18px]">
                        {item.question}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`relative inline-flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isOpen
                          ? "border-brand-ink bg-brand-ink text-white"
                          : "border-brand-ink/40 text-brand-ink group-hover:border-brand-ink"
                      }`}
                    >
                      <span className="h-[1.6px] w-3 rounded-full bg-current transition-colors duration-250" />
                      <span
                        className={`absolute h-3 w-[1.6px] rounded-full bg-current transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                          isOpen
                            ? "rotate-90 scale-y-0 opacity-0"
                            : "rotate-0 scale-y-100 opacity-100"
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`font-ui max-w-2xl pb-5 pl-15 pr-12 pt-0 text-[14.5px] leading-[1.65] text-brand-muted transition-[opacity,transform] duration-250 ease-out motion-reduce:transition-none sm:pb-6 sm:pl-18 sm:text-[15px] ${
                        isOpen
                          ? "translate-y-0 opacity-100"
                          : "-translate-y-1.5 opacity-0"
                      }`}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
