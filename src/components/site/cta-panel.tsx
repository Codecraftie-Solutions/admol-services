import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { getSettings } from "@/sanity/settings";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * In-page call to action. Leads with the lowest-effort way to start: a photo on WhatsApp.
 */
export async function CtaPanel({
  title,
  body,
  label = "Use the contact form",
  whatsappText,
  image = "/images/field/road-street-lights-night.jpg",
}: {
  title: string;
  body: string;
  label?: string;
  /** Pre-filled WhatsApp message. */
  whatsappText?: string;
  image?: string;
}) {
  const contact = await getSettings();
  return (
    <section className="container-page pb-20 lg:pb-28">
      <div className="grid overflow-hidden rounded-[1.75rem] bg-ink text-white lg:grid-cols-12">
        <Reveal className="flex flex-col justify-between gap-10 p-8 sm:p-12 lg:col-span-7 lg:p-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">Next step</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-lg text-white/70">{body}</p>
          </div>
          <div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={whatsappLink(contact.whatsapp, whatsappText)} external>
                <MessageCircle aria-hidden className="size-4" />
                Send photos on WhatsApp
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline-light" arrow>
                {label}
              </ButtonLink>
            </div>
            <p className="mt-6 font-mono text-xs text-white/50">
              Or call{" "}
              <a href={contact.phones[0].href} className="text-white underline-offset-2 hover:underline">
                {contact.phones[0].display}
              </a>
            </p>
          </div>
        </Reveal>
        <ImageReveal radius="0rem" className="relative min-h-64 lg:col-span-5 lg:min-h-full">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </ImageReveal>
      </div>
    </section>
  );
}
