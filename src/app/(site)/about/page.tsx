import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Eyebrow } from "@/components/ui/section-heading";
import { MediaSection } from "@/components/media/media-section";
import { CtaPanel } from "@/components/site/cta-panel";
import { ImageReveal, Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { getProjects, getSitesAndStates } from "@/sanity/projects";
import { getSettings } from "@/sanity/settings";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata({
  title: "About Admoltech Services Ltd. | Abuja Contractor",
  description: "Admoltech Services Ltd. (RC 8095737) is an Abuja contractor for solar lighting, backup power, boreholes, CCTV and roads, led by founder and CEO Ademola Adedeji.",
  path: "/about",
  absoluteTitle: true,
});

export default async function AboutPage() {
  const [projects, { sites, states: documentedStates }, contact] = await Promise.all([
    getProjects(),
    getSitesAndStates(),
    getSettings(),
  ]);
  const stats = [
    { value: services.length, label: "Trades under one company" },
    { value: documentedStates.length, label: "States with GPS-stamped work" },
    { value: sites.length, label: "Sites on record" },
    { value: projects.length, label: "Projects written up" },
  ];

  const details: { label: string; value: React.ReactNode }[] = [
    { label: "Registered name", value: site.name },
    { label: "Registration", value: `${site.rcNumber}, Corporate Affairs Commission` },
    { label: "Office", value: contact.address },
    ...(contact.hours ? [{ label: "Business hours", value: contact.hours }] : []),
    { label: "Founder & CEO", value: "Ademola Adedeji" },
    {
      label: "Phone",
      value: contact.phones.map((p) => (
        <a key={p.href} href={p.href} className="block hover:text-brand-600">
          {p.display}
        </a>
      )),
    },
    {
      label: "Email",
      value: (
        <a href={`mailto:${contact.email}`} className="hover:text-brand-600">
          {contact.email}
        </a>
      ),
    },
    {
      label: "Services",
      value: services.map((s, i) => (
        <span key={s.slug}>
          <Link href={`/services/${s.slug}`} className="hover:text-brand-600">
            {s.name}
          </Link>
          {i < services.length - 1 ? ", " : ""}
        </span>
      )),
    },
    { label: "States worked in", value: documentedStates.join(", ") },
    { label: "Broadcast coverage", value: "NTA Channel 5 Abuja, AIT" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Registered in Nigeria, based in Utako, working in seven states."
        description="Admoltech Services Ltd. takes on solar, water, security and civil works under one company, so one team is responsible from the first site visit to the handover."
        crumbs={[{ label: "About", href: "/about" }]}
        image="/images/field/lugbe-estate-header.jpg"
        imageAlt="Admoltech solar street lights along an estate road in Lugbe, FCT"
      />

      <section className="container-page pb-20 lg:pb-28">
        <RevealGroup as="div" className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <RevealItem
              as="div"
              key={s.label}
              className={cn(
                "py-8",
                i % 2 === 1 && "border-l border-line pl-6",
                i > 0 && "lg:border-l lg:border-line lg:pl-8",
              )}
            >
              <p className="text-5xl font-semibold tracking-tight sm:text-6xl">
                <CountUp value={s.value} />
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="container-page pb-20 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <ImageReveal
            radius="1.75rem"
            className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-surface lg:col-span-5"
          >
            <Image
              src="/images/team/ademola-adedeji.jpeg"
              alt="Ademola Adedeji, Founder and CEO of Admoltech Services Ltd."
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <Eyebrow>Leadership</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              One company answers for the whole job.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              <p>
                A new estate road might need asphalt, street lights, a borehole and cameras at the
                gate. Hire four contractors and you spend your time managing the gaps between them.
              </p>
              <p>
                Admoltech covers those trades under one registration, with one office to call. The
                company is led by its founder and CEO, Ademola Adedeji, from Utako, Abuja.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
              <div>
                <p className="font-semibold">Ademola Adedeji</p>
                <p className="text-sm text-muted">Founder &amp; CEO</p>
              </div>
              <a
                href="https://www.linkedin.com/in/ademola-adedeji-3940a9262/"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto text-sm font-medium text-brand-600 hover:text-brand-700"
              >
                LinkedIn ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Company details</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance">For your vendor file.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              The details procurement teams usually ask for first. If you need a document that
              isn&apos;t listed, email us and we&apos;ll send it.
            </p>
          </Reveal>
          <RevealGroup
            as="div"
            stagger={0.04}
            className="divide-y divide-line rounded-[var(--radius-card)] bg-white px-6 ring-1 ring-line lg:col-span-8"
          >
            {details.map((d) => (
              <RevealItem as="div" key={d.label} className="grid gap-1 py-4 sm:grid-cols-3 sm:gap-6">
                <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase sm:pt-0.5">{d.label}</p>
                <div className="text-sm sm:col-span-2">{d.value}</div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <MediaSection showcase={false} />

      <div className="pt-20 lg:pt-28">
        <CtaPanel
          title="Visit the office, or send us the site."
          body={`We're at ${contact.address}. If you'd rather not travel, a few photos on WhatsApp is enough to start.`}
          image="/images/field/bridge-street-light-install.jpg"
        />
      </div>
    </>
  );
}
