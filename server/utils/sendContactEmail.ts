import { createError } from "h3"
import { useRuntimeConfig } from "#imports"

export type ContactMessage = {
  name: string
  company: string
  email: string
  phone: string
  service: string
  message: string
}

export async function sendContactEmail(contact: ContactMessage) {
  const config = useRuntimeConfig()
  const apiKey = config.sendgridApiKey
  const fromEmail = config.sendgridFromEmail
  const toEmail = config.sendgridToEmail

  if (!apiKey || !fromEmail || !toEmail) {
    throw createError({
      statusCode: 503,
      statusMessage: "Email is not configured",
    })
  }

  const body = [
    "Neue Kontaktanfrage über avmeti.ch",
    "",
    `Name: ${contact.name}`,
    `Firma: ${contact.company || "—"}`,
    `E-Mail: ${contact.email}`,
    `Telefon: ${contact.phone}`,
    `Service: ${contact.service}`,
    "",
    "Nachricht:",
    contact.message || "—",
  ].join("\n")

  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: toEmail }] }],
      from: { email: fromEmail, name: "AVMETI Website" },
      reply_to: { email: contact.email, name: contact.name },
      subject: `Neue Anfrage: ${contact.service} — ${contact.name}`,
      content: [{ type: "text/plain", value: body }],
    }),
  })

  if (!response.ok) {
    throw createError({
      statusCode: 502,
      statusMessage: "Email could not be sent",
    })
  }
}
