"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV, PPDB_HREF, initialsOf, type NavItem } from "@/modules/public/site";

type Props = { name: string; logoUrl: string | null };

export function SiteHeader({ name, logoUrl }: Props) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenGroup(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const itemActive = (item: NavItem) =>
    item.children ? item.children.some((c) => isActive(c.href)) : isActive(item.href);

  const linkCls = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
      active ? "bg-soft text-brand" : "text-ink hover:bg-soft"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[rgba(251,249,244,0.92)] backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${name} — Beranda`}>
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt="" className="h-10 w-10 shrink-0 object-contain lg:h-12 lg:w-12" />
          ) : (
            <span
              aria-hidden="true"
              className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white lg:h-12 lg:w-12"
            >
              {initialsOf(name)}
            </span>
          )}
          <span className="font-display truncate text-base font-semibold leading-tight lg:text-lg">{name}</span>
        </Link>

        <div ref={navRef} className="hidden items-center gap-1 lg:flex">
          <nav aria-label="Navigasi utama" className="flex items-center gap-1">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    aria-expanded={openGroup === item.label}
                    onClick={() => setOpenGroup((g) => (g === item.label ? null : item.label))}
                    className={`inline-flex items-center gap-1 ${linkCls(itemActive(item))}`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${openGroup === item.label ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  {openGroup === item.label ? (
                    <ul className="absolute left-0 top-full mt-2 w-72 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-black/5">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={isActive(c.href) ? "page" : undefined}
                            className="block rounded-xl px-4 py-3 hover:bg-soft"
                          >
                            <span className="block text-sm font-semibold">{c.label}</span>
                            {c.description ? <span className="mt-0.5 block text-xs text-mute">{c.description}</span> : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={linkCls(isActive(item.href))}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <Link href={PPDB_HREF} className="btn btn-gold ml-3 !py-2.5">
            Info PPDB
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          <span className="sr-only">{mobileOpen ? "Tutup menu" : "Buka menu"}</span>
        </button>
      </div>

      {mobileOpen ? (
        <nav
          id="menu-mobile"
          aria-label="Navigasi seluler"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper lg:hidden"
        >
          <ul className="container-page space-y-6 py-6">
            {NAV.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <p className="eyebrow mb-2">{item.label}</p>
                    <ul className="space-y-1">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={isActive(c.href) ? "page" : undefined}
                            className={`block rounded-xl px-3 py-3 text-base font-semibold ${isActive(c.href) ? "bg-soft text-brand" : ""}`}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block rounded-xl px-3 py-3 text-base font-semibold ${isActive(item.href) ? "bg-soft text-brand" : ""}`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link href={PPDB_HREF} className="btn btn-gold w-full">
                Info PPDB
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}