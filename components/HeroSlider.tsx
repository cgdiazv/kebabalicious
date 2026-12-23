"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";

const BURST_RAYS = [
  // 1. Trazo corto grueso a la izquierda
  {
    d: "M15 78 C22 73 34 89 45 108 C47 112 43 114 38 110 C27 101 16 88 12 81 C11 79 13 78 15 78 Z",
    delay: "1.00s",
  },
  // 2. Trazo mediano-largo inclinado a la izquierda
  {
    d: "M56 63 C61 60 68 69 81 86 C93 102 103 116 102 121 C101 124 96 123 90 116 C78 103 61 81 54 68 C52 65 54 63 56 63 Z",
    delay: "1.05s",
  },
  // 3a. Guion superior del trazo partido izquierdo
  {
    d: "M94 29 C98 28 104 37 107 52 C108 56 104 58 102 54 C97 44 93 36 92 31 C92 30 93 29 94 29 Z",
    delay: "1.10s",
  },
  // 3b. Cuerpo inferior del trazo partido izquierdo
  {
    d: "M108 61 C110 60 115 71 124 91 C133 109 141 125 140 131 C138 134 134 131 129 122 C119 104 110 81 107 65 C106 62 107 61 108 61 Z",
    delay: "1.13s",
  },
  // 4. Trazo central vertical con punta afilada arriba
  {
    d: "M159 38 C162 56 166 84 166 112 C166 125 164 133 160 133 C156 133 154 124 154 111 C153 84 156 56 159 38 Z",
    delay: "1.17s",
  },
  // 5. Trazo alto curvado hacia la derecha
  {
    d: "M225 42 C219 63 209 94 196 125 C191 136 186 141 182 138 C179 135 182 126 188 113 C199 88 211 60 225 42 Z",
    delay: "1.21s",
  },
  // 6. Trazo corto superior derecho en forma de pincelada
  {
    d: "M263 65 C266 67 259 79 246 92 C234 103 224 110 221 108 C224 101 232 90 243 79 C253 69 260 63 263 65 Z",
    delay: "1.25s",
  },
  // 7. Trazo largo y grueso inclinado a la derecha
  {
    d: "M281 95 C273 106 254 123 233 139 C221 148 214 152 211 148 C208 144 214 137 226 127 C246 112 267 99 281 95 Z",
    delay: "1.29s",
  },
  // 8a. Guion corto inferior del trazo partido derecho
  {
    d: "M272 146 C274 149 268 154 259 158 C252 162 248 162 247 159 C246 156 252 152 260 148 C267 145 271 144 272 146 Z",
    delay: "1.33s",
  },
  // 8b. Punta superior del trazo partido derecho
  {
    d: "M332 121 C324 128 308 136 290 143 C284 145 280 144 281 140 C282 136 290 132 303 127 C316 122 327 119 332 121 Z",
    delay: "1.36s",
  },
  // 9. Trazo horizontal rústico inferior derecho
  {
    d: "M372 155 C365 164 345 173 319 178 C302 182 291 182 289 179 C294 173 309 167 329 162 C349 157 365 154 372 155 Z",
    delay: "1.40s",
  },
];

interface HeroSlide {
  id: string;
  label: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  ctaHref: string;
  blobImage: string;
  dishImage: string;
  dishAlt: string;
  dishAspectClass: string;
  dishImageClass: string;
  accentDotClass: string;
  topAccent?: {
    src: string;
    wrapperClass: string;
    sizes: string;
  };
  bottomAccent: {
    src: string;
    wrapperClass: string;
    sizes: string;
  };
}

const SLIDES: HeroSlide[] = [
  {
    id: "apple-berry-salad",
    label: "Apple-Berry Salad",
    titleLine1: "Apple-Berry",
    titleLine2: "Salad",
    description:
      "Preparada con un mix de manzanas verdes y fresas en una cama de lechugas con nuestro nuevo aderezo Chia-Berry",
    ctaHref: "/menu#kebabagreens",
    blobImage: "/images/red-blob-shape.png",
    dishImage: "/images/ensalada-copia.png",
    dishAlt:
      "Apple-Berry Salad con pollo a la parrilla, manzanas verdes, fresas y lechuga fresca",
    dishAspectClass: "aspect-[1.65/1]",
    dishImageClass:
      "object-cover object-center drop-shadow-[0_26px_32px_rgba(0,0,0,0.24)]",
    accentDotClass: "bg-[#c4221c]",
    topAccent: {
      src: "/images/green-apple.png",
      wrapperClass:
        "-top-2 left-4 h-20 w-24 sm:-top-4 sm:left-8 sm:h-24 sm:w-28 lg:-top-20 lg:-left-2 lg:h-28 lg:w-36",
      sizes: "(max-width: 640px) 96px, 144px",
    },
    bottomAccent: {
      src: "/images/strawberry.png",
      wrapperClass:
        "-bottom-8 right-10 h-20 w-20 sm:-bottom-10 sm:right-16 sm:h-24 sm:w-24 lg:-bottom-14 lg:right-20 lg:h-28 lg:w-28",
      sizes: "(max-width: 640px) 80px, 112px",
    },
  },
  {
    id: "extreme-kebab",
    label: "Extreme Kebab",
    titleLine1: "Extreme",
    titleLine2: "Kebab",
    description:
      "Cordero, chicken shawarma, falafel y papas fritas adentro con ingredientes clásicos y nuestra salsa especial en pan pita calientito",
    ctaHref: "/menu#kebabafusions",
    blobImage: "/images/green-blob-shape.png",
    dishImage: "/images/extreme-kebab-cutout.png",
    dishAlt:
      "Extreme Kebab de Kebabalicious en bandeja amarilla con cordero, pollo, falafel, papas fritas y salsa de la casa",
    dishAspectClass: "aspect-[1.62/1]",
    dishImageClass:
      "object-contain object-center drop-shadow-[0_26px_32px_rgba(0,0,0,0.26)]",
    accentDotClass: "bg-[#2e6f2d]",
    bottomAccent: {
      src: "/images/delicious-text-yellow.png",
      wrapperClass:
        "-bottom-9 right-4 h-14 w-44 -rotate-6 sm:-bottom-11 sm:right-8 sm:h-16 sm:w-52 lg:-bottom-14 lg:right-8 lg:h-20 lg:w-64",
      sizes: "(max-width: 640px) 176px, 256px",
    },
  },
];

const AUTOPLAY_MS = 5000;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setTimeout(goToNext, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, goToNext]);

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 48) {
      if (delta < 0) goToNext();
      else goToPrev();
    }
  }

  const slide = SLIDES[activeIndex];

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Destacados de Kebabalicious"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="group/slider relative isolate flex min-h-[calc(100svh-6rem)] items-center overflow-hidden border-b border-stone-200/80 bg-[#faf8f3] sm:min-h-[calc(100svh-7rem)]"
    >
      {/* Fondo común con textura irregular de salpicaduras */}
      <Image
        src="/images/hero-splatter-bg.jpg"
        alt=""
        fill
        className="pointer-events-none object-cover object-center"
        sizes="100vw"
        priority
      />

      {/* Capas animadas del slide activo */}
      <div
        key={slide.id}
        className="relative flex min-h-[calc(100svh-6rem)] w-full items-center sm:min-h-[calc(100svh-7rem)]"
      >
        {/* Capa 1: Mancha orgánica derecha */}
        <div className="rev-blob-in pointer-events-none absolute -right-12 -top-10 h-[56%] w-[78%] sm:-right-8 sm:-top-8 sm:h-[75%] sm:w-[60%] lg:-right-4 lg:-top-6 lg:h-[104%] lg:w-[54%] xl:w-[52%]">
          <Image
            src={slide.blobImage}
            alt=""
            fill
            className="object-contain object-right-top"
            sizes="(max-width: 1024px) 75vw, 50vw"
            priority
          />
        </div>

        {/* Capa 8: Hojas de lechuga en esquina superior izquierda */}
        <div className="rev-drop-left pointer-events-none absolute -top-2 left-2 z-10 h-28 w-28 sm:left-5 sm:h-36 sm:w-36 lg:left-7 lg:h-48 lg:w-48">
          <div className="rev-float-slow relative h-full w-full">
            <Image
              src="/images/lettuce-leaves.png"
              alt=""
              fill
              className="object-contain object-top"
              sizes="(max-width: 640px) 112px, (max-width: 1024px) 144px, 192px"
              priority
            />
          </div>
        </div>

        {/* Contenido principal del slide */}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 pb-20 pt-16 sm:px-10 lg:grid-cols-12 lg:gap-4 lg:px-12 lg:py-12">
          {/* Columna izquierda: Título, descripción y CTA */}
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-5 lg:col-start-2">
            <h1 className="text-4xl font-black uppercase leading-[0.94] tracking-tight text-[#161616] sm:text-5xl lg:text-6xl xl:text-[64px]">
              <span className="block overflow-hidden pb-1">
                <span className="rev-mask-up-1 block">{slide.titleLine1}</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="rev-mask-up-2 block">{slide.titleLine2}</span>
              </span>
            </h1>

            <p className="rev-fade-up mt-4 max-w-md text-sm font-medium leading-relaxed text-stone-800 sm:text-base">
              {slide.description}
            </p>

            <div className="rev-pop-in mt-7">
              <Link
                href={slide.ctaHref}
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#c4221c] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-[#a61b16] hover:shadow-md sm:px-7 sm:py-3 sm:text-sm"
              >
                <span>Ver Menú</span>
                <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Columna derecha: Plato principal + rayos blancos + acentos flotantes */}
          <div className="relative order-1 mx-auto flex w-full max-w-[600px] items-center justify-center pt-12 sm:max-w-[720px] lg:order-2 lg:col-span-6 lg:max-w-none lg:pt-8">
            {/* Capa 9 (opcional): Acento superior izquierdo */}
            {slide.topAccent && (
              <div
                className={`rev-drop-apple pointer-events-none absolute z-20 ${slide.topAccent.wrapperClass}`}
              >
                <div className="rev-float-medium relative h-full w-full">
                  <Image
                    src={slide.topAccent.src}
                    alt=""
                    fill
                    className="object-contain drop-shadow-md"
                    sizes={slide.topAccent.sizes}
                    priority
                  />
                </div>
              </div>
            )}

            {/* Capa 7: Rayos blancos gruesos y rústicos estilo pincelada */}
            <svg
              aria-hidden="true"
              viewBox="0 0 390 195"
              fill="none"
              className="pointer-events-none absolute -top-6 right-0 z-10 w-52 sm:-top-8 sm:right-2 sm:w-64 lg:-top-18 lg:-right-6 lg:w-76 xl:-top-22 xl:-right-8 xl:w-88"
            >
              {BURST_RAYS.map((ray, index) => (
                <path
                  key={index}
                  d={ray.d}
                  fill="#ffffff"
                  className="rev-ray-pop"
                  style={{ animationDelay: ray.delay }}
                />
              ))}
            </svg>

            {/* Capa 4: Plato principal */}
            <div
              className={`rev-dish-in relative z-10 w-[108%] shrink-0 sm:w-[112%] lg:w-[126%] xl:w-[134%] ${slide.dishAspectClass}`}
            >
              <Image
                src={slide.dishImage}
                alt={slide.dishAlt}
                fill
                className={slide.dishImageClass}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 720px, 900px"
                priority
              />
            </div>

            {/* Capa 10: Acento flotante inferior derecho */}
            <div
              className={`rev-rise-berry pointer-events-none absolute z-20 ${slide.bottomAccent.wrapperClass}`}
            >
              <div className="rev-float-fast relative h-full w-full">
                <Image
                  src={slide.bottomAccent.src}
                  alt=""
                  fill
                  className="object-contain drop-shadow-md"
                  sizes={slide.bottomAccent.sizes}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flechas laterales de navegación */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Slide anterior"
        className="absolute left-3 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-stone-800 shadow-md backdrop-blur-xs transition-all hover:bg-white hover:text-[#c4221c] focus:outline-none sm:inline-flex lg:left-5 lg:opacity-0 lg:group-hover/slider:opacity-100 lg:focus-visible:opacity-100"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Siguiente slide"
        className="absolute right-3 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-stone-800 shadow-md backdrop-blur-xs transition-all hover:bg-white hover:text-[#c4221c] focus:outline-none sm:inline-flex lg:right-5 lg:opacity-0 lg:group-hover/slider:opacity-100 lg:focus-visible:opacity-100"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Indicadores de slides */}
      <div
        role="tablist"
        aria-label="Seleccionar slide"
        className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-white/85 px-3.5 py-2 shadow-sm backdrop-blur-xs"
      >
        {SLIDES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Ver ${item.label}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                isActive
                  ? `w-8 ${item.accentDotClass}`
                  : "w-2.5 bg-stone-300 hover:bg-stone-400"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
