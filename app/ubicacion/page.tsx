import type { Metadata } from "next";
import Image from "next/image";
import {
  Car,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  ShoppingBag,
  Utensils,
} from "lucide-react";
import { SITE_INFO } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Ubicación",
  description:
    "Encuentra Kebabalicious en Avenida Circunvalación, Plaza Morpho #15, San Pedro Sula. Consulta horarios, mapa e indicaciones.",
};

export default function UbicacionPage() {
  return (
    <div className="pb-20">
      {/* Hero de ubicación con foto de fondo */}
      <section className="relative isolate overflow-hidden border-b border-stone-200 bg-white">
        <Image
          src="/images/burgers-fries-trio.jpg"
          alt=""
          fill
          className="pointer-events-none object-cover object-center opacity-50"
          sizes="100vw"
          priority
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/92 via-white/70 to-white/20"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#2e6f2d]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2e6f2d]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Nuestra Ubicación</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
              Visítanos en el corazón de San Pedro Sula
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-stone-700 sm:text-lg">
              Te esperamos en{" "}
              <strong className="font-semibold text-stone-900">
                Plaza Morpho #15
              </strong>{" "}
              sobre la Avenida Circunvalación. Disfruta de tus kebabs,
              hamburguesas y ensaladas en nuestro local o pasa a recoger tu
              pedido.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#d91e26] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#b3151c]"
              >
                <Navigation className="h-4 w-4" />
                <span>Abrir en Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
              <a
                href={SITE_INFO.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/90 px-6 py-3 text-sm font-bold text-stone-800 backdrop-blur-xs transition-colors hover:border-stone-400 hover:bg-white"
              >
                <Car className="h-4 w-4 text-[#2e6f2d]" />
                <span>Abrir en Waze</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa y detalles de dirección + horarios */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Mapa embebido */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm lg:col-span-7">
            <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-stone-900">
                  Mapa interactivo
                </h2>
                <p className="text-xs text-stone-500">
                  {SITE_INFO.addressLine1} · {SITE_INFO.city}
                </p>
              </div>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#d91e26] hover:underline"
              >
                Ampliar mapa
              </a>
            </div>
            <div className="relative min-h-[360px] flex-1 bg-stone-100">
              <iframe
                title="Mapa de ubicación de Kebabalicious en Plaza Morpho, San Pedro Sula"
                src={SITE_INFO.googleMapsEmbedUrl}
                className="h-full min-h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Tarjeta de dirección y horarios */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-bold text-stone-900">
                <MapPin className="h-5 w-5 text-[#d91e26]" />
                <span>Dirección exacta</span>
              </h2>
              <p className="mt-3 text-sm font-semibold text-stone-900">
                {SITE_INFO.addressLine1}
              </p>
              <p className="mt-1 text-sm text-stone-600">
                {SITE_INFO.addressLine2}
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-stone-100 pt-4">
                <Phone className="h-4 w-4 shrink-0 text-[#2e6f2d]" />
                <div className="text-sm">
                  <span className="text-stone-500">Teléfono directo: </span>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="font-bold text-stone-900 hover:text-[#d91e26]"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-bold text-stone-900">
                <Clock className="h-5 w-5 text-[#d91e26]" />
                <span>Horario de atención</span>
              </h2>
              <ul className="mt-4 divide-y divide-stone-100 text-sm">
                {SITE_INFO.schedule.map((row) => (
                  <li
                    key={row.day}
                    className="flex items-center justify-between py-2.5"
                  >
                    <span className="font-medium text-stone-700">
                      {row.day}
                    </span>
                    <span className="font-semibold text-stone-900">
                      {row.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Modalidades de servicio */}
      <section className="mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#d91e26]/10 text-[#d91e26]">
              <Utensils className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-stone-900">
              Comer en el local
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Ambiente moderno, cómodo y climatizado en Plaza Morpho para
              compartir en familia, con amigos o en tu hora de almuerzo.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#facc15]/30 text-stone-900">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-stone-900">
              Pedidos para llevar
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Llama antes de pasar para que tu orden esté recién salida de la
              cocina y lista para retirar sin esperas.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
