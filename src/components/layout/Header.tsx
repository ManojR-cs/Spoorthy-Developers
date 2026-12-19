"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ALL_NAV_ITEMS, MORE_NAV_ITEMS, PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { SECTION_IDS } from "@/lib/constants";
import { trackWebsiteAction } from "@/lib/analytics";

export function Header() {
  const pathname = usePathname();
  const sectionHref = (href: string) => href.startsWith("#") && pathname !== "/" ? `/${href}` : href;
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(SECTION_IDS.hero);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ALL_NAV_ITEMS.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMoreOpen(false);
        setIsMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const isMoreActive = MORE_NAV_ITEMS.some((item) => item.sectionId === activeSection);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileOpen
          ? "glass-header bg-navy-950 py-3"
          : "border-b border-transparent bg-gradient-to-b from-navy-950/80 via-navy-950/40 to-transparent py-4 lg:py-5"
      }`}
    >
      <div className="container-editorial flex items-center justify-between gap-4">
        <a
          href={sectionHref(`#${SECTION_IDS.hero}`)}
          onClick={() => setIsMobileOpen(false)}
          className="header-brand group inline-flex min-w-0 items-center gap-2.5 rounded-lg px-1 py-1 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 sm:gap-3"
          aria-label="Spoorthy Developers — Back to top"
        >
          <Image
            src="/assets/brand/logo-mark.png"
            alt="Spoorthy Developers Tumakuru"
            width={40}
            height={40}
            priority
            className="header-brand-mark h-8 w-8 shrink-0 sm:h-9 sm:w-9"
          />
          <span className="header-brand-copy flex min-w-0 flex-col leading-none">
            <span className="header-brand-name font-display">Spoorthy</span>
            <span className="header-brand-descriptor">D E V E L O P E R S</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId ||
              (item.sectionId === "projects" && pathname.startsWith("/projects"));
            return (
              <a
                key={item.sectionId}
                href={sectionHref(item.href)}
                aria-current={isActive ? "location" : undefined}
                className={`header-desktop-link rounded-md px-3.5 py-2 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 ${
                  isActive
                    ? "text-gold-300"
                    : "text-ivory-50/90 hover:text-gold-300"
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {/* More Dropdown */}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              aria-expanded={isMoreOpen}
              aria-haspopup="menu"
              data-active={isMoreActive ? "true" : undefined}
              onClick={() => setIsMoreOpen((prev) => !prev)}
              className={`header-desktop-more inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 ${
                isMoreActive || isMoreOpen
                  ? "text-gold-300"
                  : "text-ivory-50/90 hover:text-gold-300"
              }`}
            >
              <span>More</span>
              <svg
                className={`h-4 w-4 transition-transform duration-200 ${
                  isMoreOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {isMoreOpen ? (
              <div
                role="menu"
                aria-label="Additional sections"
                className="absolute right-0 mt-2 w-56 rounded-xl border border-gold-400/25 bg-navy-950 p-2 shadow-2xl"
              >
                {MORE_NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.sectionId ||
                    (item.sectionId === "projects" && pathname.startsWith("/projects"));
                  return (
                    <a
                      key={item.sectionId}
                      role="menuitem"
                      href={sectionHref(item.href)}
                      onClick={() => setIsMoreOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`header-desktop-dropdown-link block rounded-lg px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 ${
                        isActive
                          ? "text-gold-300 font-medium"
                          : "text-ivory-50/90 hover:text-gold-300"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={sectionHref(`#${SECTION_IDS.contact}`)}
            onClick={() => trackWebsiteAction({ event: "general_enquiry_click" })}
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-gold-400/70 bg-gold-400/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 transition hover:bg-gold-400 hover:text-navy-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
          >
            Enquire Now
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/30 bg-navy-900/60 text-ivory-50 transition hover:border-gold-400 hover:text-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 lg:hidden"
          >
            {isMobileOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileOpen ? (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] z-50 overflow-y-auto border-t border-gold-400/20 bg-navy-950 px-5 py-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300/80">
              Main Sections
            </p>
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId ||
                (item.sectionId === "projects" && pathname.startsWith("/projects"));
              return (
                <a
                  key={item.sectionId}
                  href={sectionHref(item.href)}
                  onClick={() => setIsMobileOpen(false)}
                  className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-navy-800 text-gold-300"
                      : "text-ivory-50/90 hover:bg-navy-900 hover:text-gold-300"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="my-3 h-px bg-navy-800" />

            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300/80">
              More
            </p>
            {MORE_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  href={sectionHref(item.href)}
                  onClick={() => setIsMobileOpen(false)}
                  className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-navy-800 text-gold-300"
                      : "text-ivory-50/85 hover:bg-navy-900 hover:text-gold-300"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href={sectionHref(`#${SECTION_IDS.contact}`)}
              onClick={() => {
                trackWebsiteAction({ event: "general_enquiry_click" });
                setIsMobileOpen(false);
              }}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-gold-400 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-navy-950 transition hover:bg-gold-300"
            >
              Enquire Now
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
