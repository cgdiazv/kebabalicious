"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

interface FormState {
  nombre: string;
  correo: string;
  telefono: string;
  asunto: string;
  mensaje: string;
}

const INITIAL_STATE: FormState = {
  nombre: "",
  correo: "",
  telefono: "",
  asunto: "Consulta general",
  mensaje: "",
};

const SUBJECT_OPTIONS = [
  "Consulta general",
  "Pedidos para llevar",
  "Catering y Eventos",
  "Sugerencias y comentarios",
];

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  function validate(values: FormState) {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (values.nombre.trim().length < 2) {
      nextErrors.nombre = "Por favor ingresa tu nombre completo.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.correo.trim())) {
      nextErrors.correo = "Ingresa un correo electrónico válido.";
    }

    if (values.mensaje.trim().length < 10) {
      nextErrors.mensaje =
        "Cuéntanos un poco más en tu mensaje (mínimo 10 caracteres).";
    }

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error ||
            "No pudimos enviar tu mensaje en este momento. Intenta nuevamente."
        );
        return;
      }

      setSubmitted({ ...form });
      setForm(INITIAL_STATE);
    } catch {
      setSubmitError(
        "No pudimos conectar con el servidor. Verifica tu conexión e intenta nuevamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#2e6f2d]/30 bg-white p-8 shadow-sm sm:p-10">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2e6f2d]/10 text-[#2e6f2d]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-stone-900">
          ¡Gracias por escribirnos, {submitted.nombre}!
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base">
          Hemos enviado tu mensaje sobre{" "}
          <strong className="font-semibold text-stone-900">
            {submitted.asunto}
          </strong>
          . Nuestro equipo te responderá a la brevedad al correo{" "}
          <strong className="font-semibold text-stone-900">
            {submitted.correo}
          </strong>
          .
        </p>
        <div className="mt-6 rounded-2xl bg-stone-50 p-4 text-sm text-stone-700">
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Resumen de tu mensaje
          </p>
          <p className="mt-1.5 whitespace-pre-line">{submitted.mensaje}</p>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-6 inline-flex items-center rounded-full bg-[#d91e26] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#b3151c]"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="text-2xl font-extrabold tracking-tight text-stone-900">
        Envíanos un mensaje
      </h2>
      <p className="mt-1.5 text-sm text-stone-600">
        Completa el formulario y nos pondremos en contacto contigo lo antes
        posible.
      </p>

      {submitError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#d91e26]/30 bg-[#d91e26]/5 px-4 py-3 text-sm text-[#b3151c]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contacto-nombre"
              className="block text-sm font-semibold text-stone-800"
            >
              Nombre completo <span className="text-[#d91e26]">*</span>
            </label>
            <input
              id="contacto-nombre"
              name="nombre"
              type="text"
              autoComplete="name"
              required
              disabled={isSubmitting}
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              placeholder="Ej. María Fernanda López"
              aria-invalid={Boolean(errors.nombre)}
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-4 py-2.5 text-base text-stone-900 sm:text-sm placeholder:text-stone-400 focus:border-[#d91e26] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d91e26]/20 disabled:opacity-60"
            />
            {errors.nombre && (
              <p className="mt-1.5 text-xs font-medium text-[#d91e26]">
                {errors.nombre}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contacto-correo"
              className="block text-sm font-semibold text-stone-800"
            >
              Correo electrónico <span className="text-[#d91e26]">*</span>
            </label>
            <input
              id="contacto-correo"
              name="correo"
              type="email"
              autoComplete="email"
              required
              disabled={isSubmitting}
              value={form.correo}
              onChange={(e) => setForm({ ...form, correo: e.target.value })}
              placeholder="tu@correo.com"
              aria-invalid={Boolean(errors.correo)}
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-4 py-2.5 text-base text-stone-900 sm:text-sm placeholder:text-stone-400 focus:border-[#d91e26] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d91e26]/20 disabled:opacity-60"
            />
            {errors.correo && (
              <p className="mt-1.5 text-xs font-medium text-[#d91e26]">
                {errors.correo}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contacto-telefono"
              className="block text-sm font-semibold text-stone-800"
            >
              Teléfono{" "}
              <span className="text-xs font-normal text-stone-400">
                (opcional)
              </span>
            </label>
            <input
              id="contacto-telefono"
              name="telefono"
              type="tel"
              autoComplete="tel"
              disabled={isSubmitting}
              value={form.telefono}
              onChange={(e) => setForm({ ...form, telefono: e.target.value })}
              placeholder="+504 9999-9999"
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-4 py-2.5 text-base text-stone-900 sm:text-sm placeholder:text-stone-400 focus:border-[#d91e26] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d91e26]/20 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="contacto-asunto"
              className="block text-sm font-semibold text-stone-800"
            >
              Motivo del contacto
            </label>
            <select
              id="contacto-asunto"
              name="asunto"
              disabled={isSubmitting}
              value={form.asunto}
              onChange={(e) => setForm({ ...form, asunto: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-4 py-2.5 text-base text-stone-900 sm:text-sm focus:border-[#d91e26] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d91e26]/20 disabled:opacity-60"
            >
              {SUBJECT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contacto-mensaje"
            className="block text-sm font-semibold text-stone-800"
          >
            Mensaje <span className="text-[#d91e26]">*</span>
          </label>
          <textarea
            id="contacto-mensaje"
            name="mensaje"
            rows={5}
            required
            disabled={isSubmitting}
            value={form.mensaje}
            onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
            placeholder="Escríbenos tu consulta, pedido especial o detalles de tu evento..."
            aria-invalid={Boolean(errors.mensaje)}
            className="mt-1.5 w-full resize-y rounded-xl border border-stone-300 bg-stone-50/70 px-4 py-3 text-base text-stone-900 sm:text-sm placeholder:text-stone-400 focus:border-[#d91e26] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d91e26]/20 disabled:opacity-60"
          />
          {errors.mensaje && (
            <p className="mt-1.5 text-xs font-medium text-[#d91e26]">
              {errors.mensaje}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d91e26] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#b3151c] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Enviando...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Enviar mensaje</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
