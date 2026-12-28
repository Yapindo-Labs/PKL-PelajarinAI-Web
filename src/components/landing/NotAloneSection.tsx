import Image from "next/image";

interface StickyQuote {
  text: string;
  bg: string;
  tapeBg: string;
  cardClass: string;
  tapeClass: string;
}

const STICKY_QUOTES: StickyQuote[] = [
  {
    text: "“Slide puluhan halaman menumpuk sebelum ujian.”",
    bg: "#FFE681",
    tapeBg: "#C1B7DA",
    cardClass: "lg:-rotate-2",
    tapeClass: "-top-2.5 left-[44%] -rotate-8",
  },
  {
    text: "“Susah nentuin bab mana yang harus diduluin.”",
    bg: "#D4F0FE",
    tapeBg: "#EC8D49",
    cardClass: "lg:translate-y-2 lg:rotate-[0.6deg]",
    tapeClass: "-top-2.5 left-[57%] rotate-7",
  },
  {
    text: "“Catatan kelas tercecer di banyak file.”",
    bg: "#E5E0FE",
    tapeBg: "#FAD759",
    cardClass: "lg:translate-y-1 lg:-rotate-[0.8deg]",
    tapeClass: "-top-2.5 left-[49%] -rotate-1",
  },
  {
    text: "“Sudah baca lama, tapi cepat lupa pas latihan.”",
    bg: "#FFE0CC",
    tapeBg: "#5CBDEA",
    cardClass: "lg:translate-y-1 lg:-rotate-3",
    tapeClass: "-top-2.5 left-[56%] rotate-4",
  },
];

export function NotAloneSection() {
  return (
    <section
      aria-labelledby="not-alone-heading"
      className="relative px-5 py-20 sm:px-6 sm:py-24 lg:px-5 lg:py-26"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[0.74fr_1.46fr] lg:gap-10">
        <div className="max-w-xs">
          <p className="font-handwriting text-[24px] leading-none font-bold text-brand-ink sm:text-[26px]">
            tenang aja...
          </p>

          <h2
            id="not-alone-heading"
            className="font-sans mt-2.5 text-[36px] leading-[1.06] font-bold tracking-tight text-brand-ink sm:text-[42px] lg:text-[46px]"
          >
            Hampir semua
            <br />
            pernah begini
          </h2>

          <p className="font-ui mt-4 max-w-72 text-[14.5px] leading-[1.55] font-normal text-brand-muted sm:text-[15.5px]">
            Materi padat bikin gampang kewalahan. Kamu hanya perlu alur belajar
            yang lebih tertata.
          </p>

          <div className="mt-7 sm:mt-8">
            <Image
              src="/assets/mascot/kiko-confused.png"
              alt="Maskot Kiko tampak berpikir"
              width={512}
              height={512}
              className="w-36 max-w-full object-contain select-none sm:w-40 lg:w-44"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7 lg:gap-x-6 lg:gap-y-8">
          {STICKY_QUOTES.map((note) => (
            <article
              key={note.text}
              style={{ backgroundColor: note.bg }}
              className={`relative min-h-40 rounded-[3px] px-6 pt-8 pb-10 shadow-[0_14px_28px_-14px_rgba(26,26,46,0.14)] transition-[translate,rotate,box-shadow] duration-260 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-0 hover:shadow-[0_20px_36px_-14px_rgba(26,26,46,0.18)] sm:min-h-44 sm:px-7 sm:pt-9 sm:pb-11 lg:min-h-46 ${note.cardClass}`}
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: note.tapeBg }}
                className={`pointer-events-none absolute h-5 w-12 -translate-x-1/2 rounded-[1px] opacity-95 sm:h-5.5 sm:w-13 ${note.tapeClass}`}
              />

              <p className="font-handwriting text-[25px] leading-[1.18] font-bold text-brand-ink sm:text-[27px] lg:text-[29px]">
                {note.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
