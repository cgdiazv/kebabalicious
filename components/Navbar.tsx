"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE_INFO } from "@/lib/site-data";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-24 max-w-6xl items-center justify-between px-4 sm:h-28 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center transition-opacity hover:opacity-90"
            aria-label="Kebabalicious — Ir al inicio"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
              <Image
                src="/images/logo.png"
                alt="Logo de Kebabalicious"
                fill
                className="object-contain"
                sizes="(max-width: 640px) 80px, 96px"
                priority
              />
            </div>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#d91e26] text-white shadow-sm"
                      : "text-stone-700 hover:bg-stone-100 hover:text-[#d91e26]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 transition-colors hover:border-[#d91e26] hover:text-[#d91e26]"
            >
              <Phone className="h-4 w-4 text-[#d91e26]" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-stone-800 outline-none transition-colors hover:bg-stone-100 focus:outline-none md:hidden"
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Backdrop del drawer móvil */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-50 bg-stone-950/45 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Side drawer móvil */}
      <aside
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-[80vw] max-w-xs flex-col bg-white shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-24 items-center justify-between border-b border-stone-200 px-5">
          <Link
            href="/"
            aria-label="Kebabalicious — Ir al inicio"
            onClick={() => setMobileOpen(false)}
            className="relative h-16 w-16 shrink-0"
          >
            <Image
              src="/images/logo.png"
              alt="Logo de Kebabalicious"
              fill
              className="object-contain"
              sizes="64px"
            />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            tabIndex={mobileOpen ? 0 : -1}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-stone-800 outline-none transition-colors hover:bg-stone-100 focus:outline-none"
            aria-label="Cerrar menú"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav
          aria-label="Navegación móvil"
          className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-4 py-5"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                  isActive
                    ? "bg-[#d91e26] text-white shadow-xs"
                    : "text-stone-700 hover:bg-stone-100 hover:text-[#d91e26]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2.5 border-t border-stone-200 p-4">
          <a
            href={SITE_INFO.phoneHref}
            tabIndex={mobileOpen ? 0 : -1}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#facc15] px-4 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-[#eab308]"
          >
            <Phone className="h-4 w-4" />
            <span>Llamar: {SITE_INFO.phoneDisplay}</span>
          </a>
          <a
            href={SITE_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={mobileOpen ? 0 : -1}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1ebe5d]"
          >
            <span>WhatsApp</span>
          </a>
        </div>
      </aside>
    </>
  );
}
