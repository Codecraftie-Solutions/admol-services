import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="text-sm font-medium text-brand-600">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">This page could not be found.</h1>
      <p className="mt-4 max-w-md text-muted">
        The link may be out of date. Try one of these instead.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/" arrow>
          Home
        </ButtonLink>
        <ButtonLink href="/services" variant="outline">
          Services
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Contact
        </ButtonLink>
      </div>
    </section>
  );
}
