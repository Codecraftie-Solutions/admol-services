/** WhatsApp chat link with an optional pre-filled message. Safe for server and client code. */
export function whatsappLink(base: string, text?: string) {
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
