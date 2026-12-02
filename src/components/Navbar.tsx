"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { navigation, studio } from "@/data/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-[4.4rem] max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label={`${studio.name}, home`} className="rounded-md">
          <Logo compact />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-active={isActive(pathname, item.href)}
              className="nav-link relative rounded-full px-3 py-2 text-sm text-muted"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/services#contact"
            className="ml-2 rounded-full bg-clay px-4 py-2 text-sm text-white transition hover:bg-clay-deep"
          >
            Start a project
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-foam px-3 lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span className={`absolute left-0 h-px w-5 bg-ink transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute top-1.5 left-0 h-px w-5 bg-ink ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-px w-5 bg-ink transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
          <span className="text-sm font-medium">{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      {open ? (
        <nav id="mobile-menu" className="menu-panel border-t border-line bg-foam px-4 py-4 lg:hidden" aria-label="Mobile">
          <ul className="grid gap-1">
            <li>
              <Link href="/" onClick={() => setOpenPath(null)} className="block rounded-2xl px-3 py-3 text-lg">
                Home
              </Link>
            </li>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  onClick={() => setOpenPath(null)}
                  className="block rounded-2xl px-3 py-3 text-lg aria-[current=page]:bg-sand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/services#contact"
            onClick={() => setOpenPath(null)}
            className="mt-3 block rounded-2xl bg-clay px-4 py-3 text-center text-white"
          >
            Start a project
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
