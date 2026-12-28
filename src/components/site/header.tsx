"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { mainNav, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header({
  phone,
}: {
  phone: { display: string; href: string };
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu on navigation (state adjusted during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock page scroll while the menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b border-line/70 bg-white/85 backdrop-blur-md"
        style={{ viewTransitionName: "site-header" }}
      >
        <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-[72px]">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
            <Image
              src="/brand/admoltech-logo.png"
              alt={site.name}
              width={1829}
              height={527}
              className="h-8 w-auto lg:h-9"
              preload
            />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full bg-surface p-1">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-full px-4 py-1.5 text-sm transition-colors",
                        active
                          ? "bg-white font-medium text-ink shadow-sm"
                          : "text-muted hover:text-ink",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={phone.href}
              className="hidden items-center gap-2 text-sm text-muted transition-colors hover:text-ink xl:flex"
            >
              <Phone aria-hidden className="size-4" />
              {phone.display}
            </a>
            <ButtonLink
              href="/contact"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Get a quote
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-full border border-line lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu. Rendered outside <header>: its backdrop-filter would otherwise become the
          containing block for this fixed panel and collapse it to zero height. */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto overscroll-contain bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page py-6">
          <ul className="divide-y divide-line">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={
                    isActive(pathname, item.href) ? "page" : undefined
                  }
                  className="flex items-center justify-between py-4 text-lg font-medium aria-[current=page]:text-brand-600"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <ButtonLink href="/contact" arrow>
              Get a quote
            </ButtonLink>
            <ButtonLink href={phone.href} variant="outline" external>
              Call {phone.display}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </>
  );
}
