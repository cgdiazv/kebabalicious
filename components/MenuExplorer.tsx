"use client";

import Image from "next/image";
import { UtensilsCrossed } from "lucide-react";
import { useMemo, useState } from "react";
import {
  formatLempiras,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  type MenuItem,
} from "@/lib/site-data";

const TAG_STYLES: Record<NonNullable<MenuItem["tag"]>, string> = {
  Favorito: "bg-[#facc15] text-stone-950",
  Nuevo: "bg-[#d91e26] text-white",
  Vegetariano: "bg-[#2e6f2d] text-white",
  Picante: "bg-orange-600 text-white",
};

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {item.tag && (
          <span
            className={`absolute left-3 top-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-bold shadow-sm ${TAG_STYLES[item.tag]}`}
          >
            {item.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold tracking-tight text-stone-900">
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
    </article>
  );
}

export function MenuExplorer() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | "todos">(
    "todos"
  );

  const selectedCategoryInfo = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeCategory),
    [activeCategory]
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === "todos") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      {/* Encabezado del menú con foto de fondo sutil y categorías integradas */}
      <section className="relative isolate overflow-hidden border-b border-stone-200 bg-white">
        <Image
          src="/images/mesa-de-trabajo-1-4.png"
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

        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-16 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#d91e26]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#d91e26]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>Nuestro Menú</span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
              Sabor recién hecho en cada bocado
            </h1>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              Desde kebabs tradicionales y fusiones atrevidas hasta hamburguesas
              en pan brioche y ensaladas frescas. Todos los precios están
              expresados en Lempiras (L).
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Categorías del menú"
            className="mt-8 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "todos"}
              onClick={() => setActiveCategory("todos")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeCategory === "todos"
                  ? "bg-[#d91e26] text-white shadow-sm"
                  : "border border-stone-200/90 bg-white/90 text-stone-800 backdrop-blur-xs hover:border-stone-300 hover:bg-white"
              }`}
            >
              Todos ({MENU_ITEMS.length})
            </button>
            {MENU_CATEGORIES.map((category) => {
              const count = MENU_ITEMS.filter(
                (i) => i.category === category.id
              ).length;
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? "bg-[#d91e26] text-white shadow-sm"
                      : "border border-stone-200/90 bg-white/90 text-stone-800 backdrop-blur-xs hover:border-stone-300 hover:bg-white"
                  }`}
                >
                  {category.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Listado de opciones del menú */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        {activeCategory === "todos" ? (
          <div className="space-y-14">
            {MENU_CATEGORIES.map((category) => {
              const categoryItems = MENU_ITEMS.filter(
                (item) => item.category === category.id
              );
              return (
                <div
                  key={category.id}
                  id={category.id}
                  aria-labelledby={`heading-${category.id}`}
                  className="scroll-mt-32 space-y-6"
                >
                  <div className="border-b border-stone-200 pb-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2
                        id={`heading-${category.id}`}
                        className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl"
                      >
                        {category.label}
                      </h2>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2e6f2d]">
                        {categoryItems.length}{" "}
                        {categoryItems.length === 1 ? "opción" : "opciones"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-stone-600">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {categoryItems.map((item) => (
                      <MenuCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-6">
            {selectedCategoryInfo && (
              <div className="border-b border-stone-200 pb-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
                    {selectedCategoryInfo.label}
                  </h2>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2e6f2d]">
                    {filteredItems.length}{" "}
                    {filteredItems.length === 1 ? "opción" : "opciones"}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-stone-600">
                  {selectedCategoryInfo.subtitle}
                </p>
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
