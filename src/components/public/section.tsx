import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Inbox } from "lucide-react";
import type { Img } from "@/modules/public/data";
import { Photo } from "./photo";

export function PageHero({
  title,
  eyebrow,
  description,
  image,
}: {
  title: string;
  eyebrow?: string;
  description?: string | null;
  image?: Img | null;
}) {
  return (
    <header className="dark-zone relative isolate overflow-hidden bg-brand-deep text-white">
      {image ? <Photo image={image} className="absolute inset-0 -z-10 h-full w-full opacity-30" /> : null}
      <div className="container-page animate-rise py-16 sm:py-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/70">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-white">
                Beranda
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              {title}
            </li>
          </ol>
        </nav>
        {eyebrow ? <p className="eyebrow text-gold">{eyebrow}</p> : null}
        <h1 className="font-display mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
        ) : null}
      </div>
    </header>
  );
}

export function Section({
  children,
  tone = "paper",
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  tone?: "paper" | "white" | "soft";
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  const bg = tone === "soft" ? "bg-soft" : tone === "white" ? "bg-white" : "";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-16 sm:py-24 ${bg} ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  href,
  hrefLabel = "Lihat semua",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string | null;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={id} className="font-display mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
          {title}
        </h2>
        {description ? <p className="mt-4 text-lg leading-relaxed text-mute">{description}</p> : null}
      </div>
      {href ? (
        <Link href={href} className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
          {hrefLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center rounded-3xl border border-dashed border-line bg-white px-6 py-16 text-center">
      <Inbox className="h-10 w-10 text-mute" aria-hidden="true" />
      <h2 className="font-display mt-5 text-2xl font-semibold">{title}</h2>
      {description ? <p className="mt-3 text-mute">{description}</p> : null}
      {action ? (
        <Link href={action.href} className="btn btn-primary mt-7">
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}