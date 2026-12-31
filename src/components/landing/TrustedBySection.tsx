interface PartnerBadge {
  name: string;
  mark: "circle" | "hex" | "book" | "spark" | "wave" | "grid";
}

const PARTNER_BADGES: PartnerBadge[] = [
  { name: "Aksara Edu", mark: "book" },
  { name: "Lingkar Belajar", mark: "circle" },
  { name: "Lab Literasi", mark: "grid" },
  { name: "Komunitas Sains", mark: "hex" },
  { name: "Titik Fokus", mark: "spark" },
  { name: "Ruang Diskusi", mark: "wave" },
  { name: "Kelas Mandiri", mark: "book" },
  { name: "Forum Pelajar", mark: "circle" },
  { name: "Klub Riset", mark: "hex" },
  { name: "Studio Materi", mark: "grid" },
  { name: "Giat Belajar", mark: "spark" },
];

function PartnerIcon({ mark }: { mark: PartnerBadge["mark"] }) {
  if (mark === "circle") {
    return (
      <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (mark === "hex") {
    return (
      <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.8l7.8 4.5v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z" />
        <path d="M12 7.8v8.4M8.5 10l7 4" strokeLinecap="round" />
      </svg>
    );
  }
  if (mark === "book") {
    return (
      <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" />
        <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13Z" />
      </svg>
    );
  }
  if (mark === "spark") {
    return (
      <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M12 2.5l2.5 6.8 6.8 2.7-6.8 2.7L12 21.5l-2.5-6.8-6.8-2.7 6.8-2.7L12 2.5Z" />
      </svg>
    );
  }
  if (mark === "wave") {
    return (
      <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <path d="M3 14c2.2-5 4.4-5 6.6 0s4.4 5 6.6 0 3.6-4.5 4.8-3" />
        <circle cx="12" cy="6.5" r="2" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="currentColor" aria-hidden="true">
      <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" opacity="0.55" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" opacity="0.55" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
    </svg>
  );
}

function LogoList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center gap-14 pr-14 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20"
    >
      {PARTNER_BADGES.map((partner) => (
        <li
          key={duplicate ? `dup-${partner.name}` : partner.name}
          className="flex shrink-0 items-center gap-2.5 text-[#5D6275]/80 transition-colors duration-200 select-none hover:text-brand-ink"
        >
          <PartnerIcon mark={partner.mark} />
          <span className="font-sans text-[19px] font-bold tracking-[-0.02em] whitespace-nowrap sm:text-[21px]">
            {partner.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function TrustedBySection() {
  return (
    <section
      aria-labelledby="trusted-by-heading"
      className="relative w-full border-y border-black/10 py-10 sm:py-12"
    >
      <div className="mx-auto w-full max-w-350 px-4 sm:px-6">
        <h2
          id="trusted-by-heading"
          className="font-handwriting text-center text-[28px] leading-none font-bold tracking-tight text-brand-ink sm:text-[34px]"
        >
          Dipakai oleh berbagai komunitas belajar
        </h2>

        <div className="trusted-marquee-mask mt-7 w-full overflow-hidden py-2 sm:mt-8">
          <div className="trusted-marquee-track flex w-max items-center will-change-transform">
            <LogoList />
            <LogoList duplicate />
          </div>
        </div>
      </div>
    </section>
  );
}
