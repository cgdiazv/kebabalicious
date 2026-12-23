import type { Metadata } from "next";
import Image from "next/image";
import { HelpCircle, Mail, MessageSquare, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SITE_INFO } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Comunícate con Kebabalicious en San Pedro Sula para pedidos para llevar, eventos, catering o consultas generales.",
};

const FAQS = [
  {
    question: "¿Cómo puedo hacer un pedido para llevar?",
    answer:
      "Puedes llamarnos al +504 2516-2579 o escribirnos por WhatsApp al +504 9507-1206 dentro de nuestro horario de atención para pasar a recoger tu pedido en Plaza Morpho.",
  },
  {
    question: "¿Tienen opciones vegetarianas en el menú?",
    answer:
      "Sí. Contamos con Felafel Kebab, orden de Felafel, Hummus Artesanal, Ensalada Griega, Sopa de Lentejas, Papas Fritas y Aros de Cebolla.",
  },
  {
    question: "¿Atienden pedidos grandes para oficinas o eventos?",
    answer:
      "¡Por supuesto! Escríbenos mediante el formulario seleccionando 'Catering y Eventos' con la fecha y cantidad estimada de personas, y coordinamos todo contigo.",
  },
  {
    question: "¿Cuál es el horario de atención?",
    answer:
      "Abrimos todos los días desde las 11:00 AM. De domingo a jueves cerramos a las 9:00 PM, y viernes y sábado hasta las 10:00 PM.",
  },
];

export default function ContactoPage() {
  return (
    <div className="pb-20">
      {/* Encabezado con foto de fondo */}
      <section className="relative isolate overflow-hidden border-b border-stone-200 bg-white">
        <Image
          src="/images/extreme-kebab.jpg"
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
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#d91e26]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#d91e26]">
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Contacto</span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
              Hablemos, nos encantará atenderte
            </h1>
            <p className="mt-4 text-base leading-relaxed text-stone-700 sm:text-lg">
              ¿Tienes una pregunta sobre nuestro menú, quieres coordinar un
              pedido especial o dejarnos una sugerencia? Contáctanos por el
              canal que prefieras.
            </p>
          </div>
        </div>
      </section>

      {/* Canales directos + Formulario */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Información de contacto */}
          <aside className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#25D366]/30 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#128C7E]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.41zm-8.46 18.35h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.71.97.99-3.62-.24-.37a9.89 9.89 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.47-4.44 9.88-9.91 9.88zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-base font-bold text-stone-900">
                    WhatsApp
                  </h2>
                  <p className="mt-1 text-sm text-stone-600">
                    Escríbenos directamente para pedidos para llevar o
                    consultas.
                  </p>
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1ebe5d]"
                  >
                    <span>Escribir al {SITE_INFO.whatsappDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d91e26]/10 text-[#d91e26]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-stone-900">
                    Teléfono y pedidos
                  </h2>
                  <p className="mt-1 text-sm text-stone-600">
                    Para órdenes para llevar o consultas rápidas.
                  </p>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="mt-2 inline-block text-base font-extrabold text-[#d91e26] hover:underline"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#facc15]/30 text-stone-900">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-stone-900">
                    Correo electrónico
                  </h2>
                  <p className="mt-1 text-sm text-stone-600">
                    Ideal para eventos, cotizaciones corporativas o sugerencias.
                  </p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="mt-2 inline-block text-sm font-bold text-stone-900 hover:text-[#d91e26]"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Formulario */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="h-6 w-6 text-[#d91e26]" />
          <h2 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {FAQS.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-base font-bold text-stone-900">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
