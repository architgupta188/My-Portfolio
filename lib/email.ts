import emailjs from "@emailjs/browser"

export interface ContactPayload {
  fullName: string
  email: string
  company: string
  purpose: string
  message: string
}

export interface EmailConfigStatus {
  configured: boolean
  serviceId: string
  templateId: string
  publicKey: string
}

const PLACEHOLDER_TOKENS = new Set([
  "",
  "your_service_id",
  "your_template_id",
  "your_public_key",
  "undefined",
])

export function getEmailConfig(): EmailConfigStatus {
  const serviceId =
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ??
    process.env.VITE_EMAILJS_SERVICE_ID ??
    ""
  const templateId =
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ??
    process.env.EMAILJS_TEMPLATE_ID ??
    ""
  const publicKey =
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ??
    process.env.EMAILJS_PUBLIC_KEY ??
    ""

  const configured =
    !PLACEHOLDER_TOKENS.has(serviceId.trim()) &&
    !PLACEHOLDER_TOKENS.has(templateId.trim()) &&
    !PLACEHOLDER_TOKENS.has(publicKey.trim())

  return {
    configured,
    serviceId: serviceId.trim(),
    templateId: templateId.trim(),
    publicKey: publicKey.trim(),
  }
}

export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const config = getEmailConfig()
  if (!config.configured) {
    throw new Error(
      "EmailJS credentials are not configured yet. Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY in .env.local."
    )
  }

  await emailjs.send(
    config.serviceId,
    config.templateId,
    {
      from_name: payload.fullName,
      reply_to: payload.email,
      company: payload.company || "Not specified",
      purpose: payload.purpose,
      message: payload.message,
      to_name: "Archit Gupta",
    },
    {
      publicKey: config.publicKey,
    }
  )
}
