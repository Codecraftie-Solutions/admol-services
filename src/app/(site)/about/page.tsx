import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, ClipboardCheck, HardHat, Headphones, Layers, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { MediaSection } from "@/components/media/media-section";
import { CtaPanel } from "@/components/site/cta-panel";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { documentedStates } from "@/content/gallery";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "About Admoltech",
  description:
    "Admoltech Services Ltd. (RC 8095737) is a registered Abuja-based contractor delivering solar, security, water and infrastructure projects across Nigeria.",
  alternates: { canonical: "/about" },
};

const principles = [
  { icon: ClipboardCheck, title: "Site assessment", body: "We review the location, operating conditions and practical requirements before defining the work." },
  { icon: Layers, title: "Technical planning", body: "The project scope, materials and delivery sequence are coordinated around the site assessment." },
  { icon: ShieldCheck, title: "Safety and quality", body: "Work is planned and reviewed with attention to safe execution and suitable project materials." },
  { icon: HardHat, title: "Skilled execution", body: "Field installation and supporting works are coordinated by the appropriate technical personnel." },
  { icon: Headphones, title: "Ongoing support", body: "Our team remains accessible for maintenance guidance and technical questions after delivery." },
  { icon: BadgeCheck, title: "Transparent delivery", body: "Scope, progress and handover requirements are communicated clearly throughout the project." },
];

export default function AboutPage() {
  const stats = [
    { value: String(services.length), label: "Core service lines" },
    { value: String(documentedStates.length), label: "States with documented field work" },
    { value: String(projects.length), label: "Published case studies" },
    { value: "RC 8095737", label: "Registered Nigerian company" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A practical partner for complex field work."
        description="Admoltech Services Ltd. is a registered, Abuja-based multidisciplinary contractor delivering solar, security, water and infrastructure projects across Nigeria."
        crumbs={[{ label: "About", href: "/about" }]}
        image="/images/field/lugbe-estate-header.jpg"
        imageAlt="Admoltech solar street lights along an estate road in Lugbe, FCT"
      />

      {/* Stats */}
      <section className="container-page pb-20 lg:pb-28">
        <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={
                i === 1
                  ? "rounded-[var(--radius-card)] bg-brand-500 p-6 text-white"
                  : "rounded-[var(--radius-card)] bg-surface p-6"
              }
            >
              <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</dd>
              <dt className={i === 1 ? "mt-2 text-sm text-white/85" : "mt-2 text-sm text-muted"}>{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Founder */}
      <section className="container-page pb-20 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-surface lg:col-span-5">
            <Image
              src="/images/team/ademola-adedeji.jpeg"
              alt="Ademola Adedeji, Founder and CEO of Admoltech Services Ltd."
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>Leadership</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Registered, accountable and built around delivery.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Admoltech Services Ltd. provides solar street lights, inverter installation,
                solar-powered boreholes, CCTV camera setup, road construction and general
                contracting — combining practical engineering, quality equipment and attentive
                support to deliver systems clients can rely on.
              </p>
              <p>
                One delivery partner across solar, electrical, water, surveillance and civil
                infrastructure means fewer hand-offs, clearer responsibility and a single point of
                contact from assessment to handover.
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
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="How we deliver"
            title="Planning, execution and support"
            aside="The same principles apply whether we are lighting a single street or coordinating a multi-package contract."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-line sm:p-8">
                <span className="grid size-11 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <MediaSection showcase={false} />

      <div className="pt-20 lg:pt-28">
        <CtaPanel
          title="Work with a registered, accountable contractor."
          body={`Visit us at ${site.address}, or send your project details and we’ll respond during business hours.`}
        />
      </div>
    </>
  );
}
