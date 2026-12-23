import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { MenuExplorer } from "@/components/MenuExplorer";
import { SITE_INFO } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Menú",
  description:
    "Explora el menú completo de Kebabalicious: Kebabaclassics, Kebabafusions, Burgerlicious, Kebabagreens, Kiddielicious y Complementos en San Pedro Sula.",
};

export default function MenuPage() {
  return (
    <div className="pb-20">
      <MenuExplorer />

      {/* Banner de pedidos */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-stone-900 p-8 text-white sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              ¿Listo para ordenar tu favorito?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-300 sm:text-base">
              Haz tu pedido para llevar llamando directamente al restaurante, o
              visítanos en Plaza Morpho.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#facc15] px-6 py-3 text-sm font-extrabold text-stone-950 transition-colors hover:bg-[#eab308]"
            >
              <Phone className="h-4 w-4" />
              <span>Ordenar: {SITE_INFO.phoneDisplay}</span>
            </a>
            <Link
              href="/ubicacion"
              className="inline-flex items-center gap-2 rounded-full border border-stone-700 bg-stone-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-stone-500 hover:bg-stone-700"
            >
              <MapPin className="h-4 w-4 text-[#facc15]" />
              <span>Ver ubicación</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
