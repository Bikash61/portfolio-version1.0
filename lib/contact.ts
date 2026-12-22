/**
 * EmailJS configuration. NEXT_PUBLIC_* values are inlined at build time, so this
 * works in both server and client components. The EmailJS public key is
 * designed to be exposed; abuse protection lives in the EmailJS dashboard
 * (allowed origins, rate limits) plus the form's honeypot field.
 */
export const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '',
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '',
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? '',
}

export const contactFormConfigured = Boolean(
  emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey,
)
