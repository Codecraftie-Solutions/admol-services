import { Header } from "@/components/site/header";
import { getSettings } from "@/sanity/settings";
import { Analytics } from "@vercel/analytics/next";
import { ContactClickTracker } from "@/components/site/contact-click-tracker";
import { Footer } from "@/components/site/footer";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { MotionProvider } from "@/components/motion/motion-provider";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const contact = await getSettings();
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header phone={contact.phones[0]} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <ContactClickTracker />
        <Analytics />
      </div>
    </MotionProvider>
  );
}
