import { ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";

/** In-page call to action, used before the footer on detail pages. */
export function CtaPanel({
  title,
  body,
  label = "Request a quote",
}: {
  title: string;
  body: string;
  label?: string;
}) {
  return (
    <section className="container-page pb-20 lg:pb-28">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-brand-500 p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden
          className="absolute -top-24 -right-24 size-72 rounded-full bg-white/10 blur-2xl"
        />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-xl text-white/85">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <ButtonLink href="/contact" variant="dark" arrow>
              {label}
            </ButtonLink>
            <ButtonLink href={site.phones[0].href} variant="outline-light" external>
              Call {site.phones[0].display}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
