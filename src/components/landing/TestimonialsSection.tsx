interface TestimonialCard {
  name: string;
  initial: string;
  quote: string;
  bg: string;
  borderClass: string;
  pinColor: string;
  pinHighlight: string;
  avatarClass: string;
  tiltClass: string;
}

const STATS = [
  { value: "10.000+", label: "pelajar terdaftar" },
  { value: "45.000+", label: "catatan tersusun" },
  { value: "4.8/5", label: "skor kepuasan", circled: true },
  { value: "120+", label: "kelompok belajar" },
];

const TESTIMONIALS: TestimonialCard[] = [
  {
    name: "Nadia Putri",
    initial: "N",
    quote:
      "\"Slide matkul yang biasanya bikin bingung sekarang bisa langsung diringkas rapi sebelum masuk kelas. Lebih gampang buat diulang lagi.\"",
    bg: "#FFFFFF",
    borderClass: "border border-black/6",
    pinColor: "#F96607",
    pinHighlight: "#FF9E57",
    avatarClass: "border border-[#F0BA96] bg-white text-[#F76703]",
    tiltClass: "md:-rotate-[1.6deg]",
  },
  {
    name: "Raka Pratama",
    initial: "R",
    quote:
      "\"Fitur kartu hafalan dan latihan soalnya bantu banget pas persiapan UTS. Tidak perlu lagi pindah-pindah aplikasi saat belajar.\"",
    bg: "#FFE681",
    borderClass: "border border-black/4",
    pinColor: "#21ADFA",
    pinHighlight: "#7DD3FC",
    avatarClass: "border border-brand-ink bg-white text-brand-ink",
    tiltClass: "md:translate-y-7",
  },
  {
    name: "Dina Larasati",
    initial: "D",
    quote:
      "\"Rekaman diskusi kelompok tinggal diunggah lalu berubah jadi poin inti. Sangat menghemat waktu saat deadline tugas mepet.\"",
    bg: "#E8F6FF",
    borderClass: "border border-black/4",
    pinColor: "#56CC04",
    pinHighlight: "#9BE564",
    avatarClass: "border border-[#F0BA96] bg-white text-[#F76703]",
    tiltClass: "md:-rotate-[1.8deg]",
  },
];

function StarRow() {
  return (
    <div
      className="mt-0.5 flex items-center gap-px"
      aria-label="5 dari 5 bintang"
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="size-4 text-[#F5AE18]"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2.8l2.76 5.6 6.18.9-4.47 4.35 1.05 6.15L12 16.9l-5.52 2.9 1.05-6.15-4.47-4.35 6.18-.9L12 2.8Z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative px-5 pt-22 pb-26 sm:px-6 sm:pt-26 sm:pb-32 lg:px-5 lg:pt-28 lg:pb-34"
    >
      <div className="mx-auto w-full max-w-334">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-ui text-[12.5px] font-bold tracking-[0.08em] text-brand-orange uppercase">
              Cerita dari pelajar
            </p>
            <h2
              id="testimonials-heading"
              className="font-sans mt-2.5 text-[40px] leading-[1.06] font-bold tracking-tight text-brand-ink sm:text-[48px] lg:text-[56px]"
            >
              Belajar Terasa
              <br />
              Lebih Terarah
            </h2>
          </div>

          <p className="font-ui max-w-md text-[15.5px] leading-[1.6] font-normal text-brand-muted sm:text-[16.5px] lg:pb-1">
            Data contoh dan ulasan simulasi untuk menggambarkan pengalaman
            belajar menggunakan Pelajarin AI.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-y-8 border-y-[1.5px] border-brand-ink py-8 sm:mt-14 sm:py-9 lg:grid-cols-4 lg:py-10">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col ${
                idx < 2
                  ? "items-center text-center lg:items-start lg:text-left"
                  : "items-center text-center"
              }`}
            >
              <span className="relative inline-block">
                <span className="font-sans relative z-10 text-[34px] leading-none font-bold tracking-tight text-brand-ink tabular-nums sm:text-[44px] lg:text-[50px]">
                  {stat.value}
                </span>

                {stat.circled && (
                  <svg
                    viewBox="0 0 180 76"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute top-[-28%] left-[-14%] z-0 h-[156%] w-[128%] text-brand-orange"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M148 16C116 4 56 4 24 20C4 31 5 54 31 64C68 75 134 71 162 52C180 39 175 17 146 11C126 7 104 7 89 9"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                )}
              </span>

              <span className="font-handwriting mt-2 text-[24px] leading-none font-semibold text-brand-ink/85 sm:text-[27px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-7 lg:mt-16 lg:gap-9">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              style={{ backgroundColor: item.bg }}
              className={`relative flex min-h-72 flex-col justify-between rounded-[3px] px-8 pt-11 pb-8 shadow-[0_14px_30px_-14px_rgba(26,26,46,0.12)] transition-[translate,rotate,box-shadow] duration-260 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[0_20px_38px_-16px_rgba(26,26,46,0.18)] sm:min-h-78 sm:px-9 sm:pt-12 sm:pb-9 ${item.borderClass} ${item.tiltClass}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3.5 left-1/2 size-6.5 -translate-x-1/2 rounded-full shadow-[0_4px_8px_rgba(26,26,46,0.22)]"
                style={{
                  backgroundImage: `radial-gradient(circle at 35% 32%, ${item.pinHighlight} 0%, ${item.pinColor} 68%)`,
                }}
              />

              <p className="font-ui text-[15.5px] leading-[1.62] font-normal text-brand-ink sm:text-[16.5px]">
                {item.quote}
              </p>

              <div className="mt-8 flex items-center gap-3.5">
                <span
                  className={`font-sans inline-flex size-10 shrink-0 items-center justify-center rounded-full text-[14.5px] font-bold ${item.avatarClass}`}
                >
                  {item.initial}
                </span>

                <div>
                  <p className="font-sans text-[14.5px] leading-tight font-bold text-brand-ink sm:text-[15px]">
                    {item.name}
                  </p>
                  <StarRow />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
