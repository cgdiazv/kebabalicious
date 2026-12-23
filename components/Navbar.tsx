"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { NAV_LINKS, SITE_INFO } from "@/lib/site-data";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white">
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
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-800 transition-colors hover:bg-stone-100 md:hidden"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 pb-5 pt-3 md:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-[#d91e26] text-white"
                      : "text-stone-700 hover:bg-stone-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={SITE_INFO.phoneHref}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#facc15] px-4 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-[#eab308]"
            >
              <Phone className="h-4 w-4" />
              <span>Llamar: {SITE_INFO.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
