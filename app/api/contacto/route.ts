interface ContactPayload {
  nombre?: unknown;
  correo?: unknown;
  telefono?: unknown;
  asunto?: unknown;
  mensaje?: unknown;
}

const ALLOWED_SUBJECTS = new Set([
  "Consulta general",
  "Pedidos para llevar",
  "Catering y Eventos",
  "Sugerencias y comentarios",
]);

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "El servicio de correo no está configurado en el servidor." },
      { status: 500 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { error: "Solicitud inválida." },
      { status: 400 }
    );
  }

  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  const correo = typeof body.correo === "string" ? body.correo.trim() : "";
  const telefono = typeof body.telefono === "string" ? body.telefono.trim() : "";
  const rawAsunto = typeof body.asunto === "string" ? body.asunto.trim() : "";
  const asunto = ALLOWED_SUBJECTS.has(rawAsunto)
    ? rawAsunto
    : "Consulta general";
  const mensaje = typeof body.mensaje === "string" ? body.mensaje.trim() : "";

  if (nombre.length < 2 || nombre.length > 120) {
    return Response.json(
      { error: "Por favor ingresa tu nombre completo." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) || correo.length > 160) {
    return Response.json(
      { error: "Ingresa un correo electrónico válido." },
      { status: 400 }
    );
  }

  if (telefono.length > 40) {
    return Response.json(
      { error: "El número de teléfono es demasiado largo." },
      { status: 400 }
    );
  }

  if (mensaje.length < 10 || mensaje.length > 3000) {
    return Response.json(
      { error: "Tu mensaje debe tener entre 10 y 3000 caracteres." },
      { status: 400 }
    );
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL ||
    "Kebabalicious Web <notifications@indevasa.com>";
  const toEmail = process.env.CONTACT_TO_EMAIL || "info@eatkebabalicious.com";

  const safeNombre = escapeHtml(nombre);
  const safeCorreo = escapeHtml(correo);
  const safeTelefono = escapeHtml(telefono || "No proporcionado");
  const safeAsunto = escapeHtml(asunto);
  const safeMensaje = escapeHtml(mensaje).replace(/\n/g, "<br />");

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #1c1917; max-width: 600px; margin: 0 auto; padding: 24px;">
      <div style="border-bottom: 3px solid #d91e26; padding-bottom: 12px; margin-bottom: 20px;">
        <h1 style="margin: 0; font-size: 20px; color: #1c1917;">Nuevo mensaje desde Kebabalicious</h1>
        <p style="margin: 4px 0 0; font-size: 13px; color: #57534e;">Formulario de contacto del sitio web</p>
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #57534e; width: 140px;"><strong>Nombre:</strong></td>
          <td style="padding: 8px 0;">${safeNombre}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #57534e;"><strong>Correo:</strong></td>
          <td style="padding: 8px 0;"><a href="mailto:${safeCorreo}" style="color: #d91e26;">${safeCorreo}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #57534e;"><strong>Teléfono:</strong></td>
          <td style="padding: 8px 0;">${safeTelefono}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #57534e;"><strong>Motivo:</strong></td>
          <td style="padding: 8px 0;">${safeAsunto}</td>
        </tr>
      </table>
      <div style="margin-top: 20px; padding: 16px; background-color: #fafaf9; border: 1px solid #e7e5e4; border-radius: 10px;">
        <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #57534e;"><strong>Mensaje</strong></p>
        <p style="margin: 0; font-size: 14px; line-height: 1.6;">${safeMensaje}</p>
      </div>
    </div>
  `;

  const text = [
    "Nuevo mensaje desde Kebabalicious",
    "----------------------------------",
    `Nombre: ${nombre}`,
    `Correo: ${correo}`,
    `Teléfono: ${telefono || "No proporcionado"}`,
    `Motivo: ${asunto}`,
    "",
    "Mensaje:",
    mensaje,
  ].join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: correo,
        subject: `[Kebabalicious] ${asunto} — ${nombre}`,
        html,
        text,
      }),
    });

    if (!resendResponse.ok) {
      const errorData = (await resendResponse.json().catch(() => null)) as {
        message?: string;
      } | null;
      console.error("Resend API error:", resendResponse.status, errorData);
      return Response.json(
        {
          error:
            "No pudimos enviar tu mensaje en este momento. Intenta de nuevo o contáctanos por WhatsApp.",
        },
        { status: 502 }
      );
    }

    const data = (await resendResponse.json()) as { id?: string };
    return Response.json({ ok: true, id: data.id ?? null });
  } catch (error) {
    console.error("Error sending contact email:", error);
    return Response.json(
      {
        error:
          "Ocurrió un error de conexión al enviar tu mensaje. Intenta nuevamente.",
      },
      { status: 500 }
    );
  }
}
