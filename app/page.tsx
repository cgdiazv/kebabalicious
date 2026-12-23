import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChefHat,
  Flame,
  Leaf,
  MapPin,
} from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import {
  formatLempiras,
  MENU_CATEGORIES,
  MENU_ITEMS,
  SITE_INFO,
  type MenuCategoryId,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Kebabalicious en San Pedro Sula: kebabs clásicos y de autor, hamburguesas artesanales y ensaladas frescas en Plaza Morpho.",
};

const CATEGORY_PREVIEW_IMAGE: Record<MenuCategoryId, string> = {
  kebabaclassics: "/images/chicken-shawarma.jpg",
  kebabafusions: "/images/extreme-kebab.jpg",
  burgerlicious: "/images/burgers-fries-trio.jpg",
  kebabagreens: "/images/apple-berry-salad.jpg",
  kiddielicious: "/images/chicken-fingers.jpg",
  complementos: "/images/combo.png",
};

const FAVORITE_IDS = [
  "extreme-kebab",
  "philly-steak-kebab",
  "chicken-shawarma",
  "philly-burger",
  "apple-berry-salad",
  "red-sea-kebab",
];

const HIGHLIGHTS = [
  {
    icon: Flame,
    title: "Preparado al momento",
    description:
      "Cada kebab, hamburguesa y acompañamiento sale recién hecho de nuestra plancha con pan calientito.",
  },
  {
    icon: Leaf,
    title: "Ingredientes frescos",
    description:
      "Vegetales seleccionados todos los días, frutas frescas en nuestras ensaladas y aderezos artesanales.",
  },
  {
    icon: ChefHat,
    title: "Fusión con personalidad",
    description:
      "Recetas mediterráneas clásicas combinadas con sabores atrevidos que solo encuentras en Kebabalicious.",
  },
];

export default function HomePage() {
  const favorites = MENU_ITEMS.filter((item) => FAVORITE_IDS.includes(item.id));
  const hotHoney = MENU_ITEMS.find((item) => item.id === "hot-honey-chicken");

  return (
    <div className="overflow-x-clip">
      {/* 1. Hero Principal estilo Slider Revolution */}
      <HeroSlider />

      {/* 2. Categorías del Menú */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#d91e26]">
              Explora por categoría
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Algo delicioso para cada antojo
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#d91e26] hover:underline"
          >
            <span>Ver menú completo</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MENU_CATEGORIES.map((category) => {
            const count = MENU_ITEMS.filter(
              (item) => item.category === category.id
            ).length;
            return (
              <Link
                key={category.id}
                href={`/menu#${category.id}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <Image
                    src={CATEGORY_PREVIEW_IMAGE[category.id]}
                    alt={category.label}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#2e6f2d]">
                    {count} {count === 1 ? "opción" : "opciones"}
                  </span>
                  <h3 className="mt-1 text-base font-extrabold text-stone-900 group-hover:text-[#d91e26]">
                    {category.label}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-600">
                    {category.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Destacado de la Casa: Hot Honey Chicken */}
      {hotHoney && (
        <section className="bg-[#1e4d1e] text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-3xl border border-white/15 bg-black/20 shadow-2xl">
                <Image
                  src="/images/hothoneychicken.png"
                  alt="Nuevo Hot Honey Chicken de Kebabalicious"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 384px"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Prueba el nuevo{" "}
                <span className="text-[#facc15]">Hot Honey Chicken</span>
              </h2>

              <p className="max-w-xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
                {hotHoney.description} Crujiente por fuera, jugoso por dentro y
                con el balance perfecto entre dulce y picante.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <span className="rounded-2xl bg-white/10 px-5 py-2.5 text-xl font-extrabold text-[#facc15] backdrop-blur-xs">
                  {formatLempiras(hotHoney.price)}
                </span>
                <Link
                  href="/menu#burgerlicious"
                  className="inline-flex items-center gap-2 rounded-full bg-[#d91e26] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#b3151c]"
                >
                  <span>Ver en Burgerlicious</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Favoritos de San Pedro Sula */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#d91e26]">
              Los más pedidos
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Favoritos de la casa
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#d91e26] hover:underline"
          >
            <span>Explorar las {MENU_ITEMS.length} opciones</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((item) => (
            <Link
              key={item.id}
              href={`/menu#${item.category}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {item.tag && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#facc15] px-3 py-1 text-xs font-bold text-stone-950 shadow-xs">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-stone-900 group-hover:text-[#d91e26]">
                    {item.name}
                  </h3>
                  <span className="shrink-0 rounded-lg bg-stone-100 px-2.5 py-1 text-sm font-extrabold text-[#d91e26]">
                    {formatLempiras(item.price)}
                  </span>
                </div>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Experiencia Kebabalicious */}
      <section className="border-y border-stone-200 bg-stone-50/70">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-md">
              <Image
                src="/images/51-kebabalicious.jpg"
                alt="Cliente disfrutando ensalada, kebab y bebida en Kebabalicious"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-md">
              <Image
                src="/images/mesa-de-trabajo-1-3.png"
                alt="Ensaladas frescas con carne de gyro y pollo crujiente compartidas en mesa"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2e6f2d]">
              Nuestra esencia
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Fresco, abundante y hecho para compartir
            </h2>
            <p className="text-base leading-relaxed text-stone-600">
              Ya sea que vengas por un almuerzo ligero con nuestras{" "}
              <strong className="font-semibold text-stone-900">
                Kebabagreens
              </strong>{" "}
              o por un{" "}
              <strong className="font-semibold text-stone-900">
                Extreme Kebab
              </strong>{" "}
              para recargar energías, cuidamos cada detalle desde el marinado
              hasta el último toque de salsa.
            </p>

            <div className="space-y-4 pt-2">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-white p-4"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#d91e26] shadow-xs">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-stone-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-stone-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Accesos a Ubicación y Contacto */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2e6f2d]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2e6f2d]">
                <MapPin className="h-3.5 w-3.5" />
                <span>Ubicación</span>
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-stone-900">
                Visítanos en Plaza Morpho
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {SITE_INFO.addressLine1}, {SITE_INFO.addressLine2}. Abiertos de
                lunes a domingo desde las 11:00 AM.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/ubicacion"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#2e6f2d] hover:underline"
              >
                <span>Ver mapa, horarios e indicaciones</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-stone-900 p-8 text-white shadow-sm">
            <div>
              <span className="inline-block rounded-full bg-[#facc15] px-3 py-1 text-xs font-bold uppercase tracking-wider text-stone-950">
                Contacto y Eventos
              </span>
              <h3 className="mt-3 text-2xl font-extrabold">
                ¿Planeas un evento o tienes consultas?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">
                Escríbenos para cotizaciones de catering, pedidos grupales para
                oficinas o cualquier duda sobre nuestro menú.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#facc15] hover:underline"
              >
                <span>Ir a la página de Contacto</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
