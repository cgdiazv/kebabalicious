import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-stone-950 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="flex items-start">
          <Link
            href="/"
            aria-label="Kebabalicious — Ir al inicio"
            className="inline-flex transition-opacity hover:opacity-90"
          >
            <div className="relative h-32 w-32 sm:h-36 sm:w-36">
              <Image
                src="/images/logo.png"
                alt="Logo de Kebabalicious"
                fill
                className="object-contain object-left"
                sizes="(max-width: 640px) 128px, 144px"
              />
            </div>
          </Link>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            Navegación
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-[#facc15]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            Visítanos
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
              <span>
                {SITE_INFO.addressLine1}, {SITE_INFO.addressLine2}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-stone-400" />
              <span>{SITE_INFO.hoursSummary}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-stone-400" />
              <a
                href={SITE_INFO.phoneHref}
                className="font-semibold text-white transition-colors hover:text-[#facc15]"
              >
                {SITE_INFO.phoneDisplay}
              </a>
            </li>
          </ul>

          <div className="mt-5 flex items-center gap-3">
            <a
              href={SITE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Kebabalicious"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-800 bg-stone-900 text-stone-400 transition-colors hover:border-stone-600 hover:text-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.7V21h3.3z" />
              </svg>
            </a>
            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Kebabalicious"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-800 bg-stone-900 text-stone-400 transition-colors hover:border-stone-600 hover:text-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {SITE_INFO.brandName}. Todos los derechos reservados.</p>
          <p>Hecho con sabor en San Pedro Sula, Honduras.</p>
        </div>
      </div>
    </footer>
  );
}
