"use client";

import {
  type MouseEvent as ReactMouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Fitur", href: "/#fitur" },
  { label: "Keunggulan", href: "/#perbandingan" },
  { label: "Aplikasi", href: "/#mobile-app" },
  { label: "FAQ", href: "/#faq" },
];

const LANG_OPTIONS = [
  { code: "EN", short: "US" },
  { code: "ID", short: "ID" },
  { code: "MY", short: "MY" },
] as const;

type LangCode = (typeof LANG_OPTIONS)[number]["code"];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<LangCode>("ID");
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const activeLang =
    LANG_OPTIONS.find((opt) => opt.code === lang) ?? LANG_OPTIONS[1];

  const isLinkActive = (href: string) =>
    !href.startsWith("/#") &&
    (pathname === href || pathname.startsWith(`${href}/`));

  const handleNavClick = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("/#")) {
      if (pathname === "/") {
        const hash = href.slice(2);
        const target = document.getElementById(hash);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", `#${hash}`);
        }
      }
      setMobileOpen(false);
      return;
    }

    setMobileOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header
      className={`font-ui fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
        scrolled ? "px-3 pt-3.5 sm:px-6 sm:pt-4" : "px-0 pt-0"
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className={`mx-auto flex items-center justify-between border transition-all duration-300 ease-out ${
          scrolled
            ? "navbar-pill-scrolled h-13.5 max-w-5xl rounded-full border-black/8 bg-white/70 px-3.5 backdrop-blur-lg backdrop-saturate-150 sm:px-5"
            : "h-17 w-full max-w-332 border-transparent bg-transparent px-3 sm:px-6"
        }`}
      >
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-1.5 sm:gap-2"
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

        <ul className="hidden items-center gap-5 md:flex lg:gap-9">
          {NAV_LINKS.map((item) => {
            const isActive = isLinkActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-[15px] tracking-normal transition-colors ${
                    isActive
                      ? "font-semibold text-brand-orange"
                      : "font-medium text-brand-ink hover:text-brand-orange"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Aksi Kanan */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3 md:gap-3.5">
          <button
            type="button"
            aria-label="Ubah tema"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-brand-ink transition-colors hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/30 sm:inline-flex"
          >
            <Moon className="h-4.5 w-4.5 -scale-x-100" strokeWidth={1.6} />
          </button>

          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Switcher Bahasa Kompak — border hilang saat scrolled agar menyatu di dalam pill */}
            <div ref={langRef} className="relative hidden md:block">
              <button
                type="button"
                aria-expanded={langOpen}
                onClick={() => setLangOpen((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-1 rounded-full border text-brand-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/30 ${
                  scrolled
                    ? "h-8 border-transparent bg-transparent px-2.5 hover:bg-black/5"
                    : "h-9.5 border-black/5 bg-white/55 px-3 hover:bg-white/90"
                }`}
              >
                <span className="text-[11px] font-semibold text-brand-ink">
                  {activeLang.short}
                </span>
                <span className="text-[13px] font-medium text-brand-ink">
                  {activeLang.code}
                </span>
                <ChevronDown
                  className={`ml-0.5 h-3.5 w-3.5 text-brand-muted transition-transform duration-150 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {langOpen && (
                <div className="animate-dropdown-in lang-dropdown-shadow absolute right-0 mt-2 min-w-28 rounded-2xl border border-black/5 bg-white p-1.5">
                  <div className="flex flex-col gap-0.5">
                    {LANG_OPTIONS.map((opt) => {
                      const isActive = lang === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => {
                            setLang(opt.code);
                            setLangOpen(false);
                          }}
                          className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left whitespace-nowrap transition-colors focus:outline-none ${
                            isActive
                              ? "bg-orange-50 text-brand-orange"
                              : "text-brand-ink hover:bg-neutral-50"
                          }`}
                        >
                          <span
                            className={`text-[11px] font-semibold ${
                              isActive ? "text-brand-orange" : "text-brand-ink"
                            }`}
                          >
                            {opt.short}
                          </span>
                          <span className="text-[13px] font-medium">
                            {opt.code}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/#mulai"
              className={`btn-tactile-orange-sm inline-flex items-center justify-center rounded-full font-medium text-white ${
                scrolled
                  ? "h-9 px-4 text-sm sm:px-5"
                  : "h-9 px-4 text-sm sm:h-10 sm:px-6.5 sm:text-[15px]"
              }`}
            >
              Mulai
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-brand-ink hover:bg-black/5 focus:outline-none md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Drawer Menu Mobile */}
      {mobileOpen && (
        <div className="mx-3 mt-2 rounded-2xl border border-black/8 bg-white/95 p-3 shadow-lg backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = isLinkActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`block rounded-xl px-3 py-2.5 text-[15px] transition-colors ${
                      isActive
                        ? "bg-orange-50 font-semibold text-brand-orange"
                        : "font-medium text-brand-ink hover:bg-orange-50 hover:text-brand-orange"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-2 border-t border-black/6 pt-2.5">
            <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-wide text-brand-muted uppercase">
              Bahasa
            </p>
            <div className="grid grid-cols-3 gap-1.5 px-1">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => {
                    setLang(opt.code);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-center gap-1 rounded-xl px-2 py-2 text-[13px] font-medium transition-colors ${
                    lang === opt.code
                      ? "bg-orange-50 text-brand-orange"
                      : "bg-neutral-50 text-brand-ink"
                  }`}
                >
                  <span className="text-[11px] font-semibold">{opt.short}</span>
                  <span>{opt.code}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
