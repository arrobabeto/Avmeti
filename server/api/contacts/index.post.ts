import { createError, defineEventHandler, readBody } from "h3"
import { sendContactEmail } from "~/server/utils/sendContactEmail"

const LIMITS = {
  name: 120,
  company: 160,
  email: 254,
  phone: 40,
  service: 160,
  message: 4000,
} as const

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const contact = readContact(body)
  await sendContactEmail(contact)
  return { ok: true }
})

function readContact(body: unknown) {
  const input = isRecord(body) ? body : {}
  const contact = {
    name: clean(input.name, LIMITS.name),
    company: clean(input.company, LIMITS.company),
    email: clean(input.email, LIMITS.email),
    phone: clean(input.phone, LIMITS.phone),
    service: clean(input.service, LIMITS.service),
    message: clean(input.message, LIMITS.message),
  }

  if (
    !contact.name ||
    !contact.email ||
    !EMAIL_PATTERN.test(contact.email) ||
    !contact.phone ||
    !contact.service
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid contact request",
    })
  }

  return contact
}

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return ""
  let text = ""
  for (const char of value) {
    const code = char.charCodeAt(0)
    text += code < 32 || code === 127 ? " " : char
  }
  return text.trim().slice(0, max)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}
