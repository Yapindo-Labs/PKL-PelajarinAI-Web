"use client";

import {
  type MouseEvent as ReactMouseEvent,
  useEffect,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Fitur", href: "/#fitur" },
  { label: "Keunggulan", href: "/#perbandingan" },
  { label: "Aplikasi", href: "/#mobile-app" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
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
      </nav>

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
        </div>
      )}
    </header>
  );
}
