import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination({
  page,
  totalPages,
  basePath,
}: {
  page: number;
  totalPages: number;
  basePath: string;
}) {
  if (totalPages <= 1) return null;
  const href = (p: number) => (p === 1 ? basePath : `${basePath}?page=${p}`);
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);
  const base = "inline-flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold";

  return (
    <nav aria-label="Paginasi" className="mt-14 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className={`${base} border border-line bg-white hover:border-[var(--sch-brand)]`}>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">Halaman sebelumnya</span>
        </Link>
      ) : null}
      {pages.map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === page ? "page" : undefined}
          className={`${base} ${
            p === page ? "bg-brand text-white" : "border border-line bg-white hover:border-[var(--sch-brand)]"
          }`}
        >
          {p}
        </Link>
      ))}
      {page < totalPages ? (
        <Link href={href(page + 1)} rel="next" className={`${base} border border-line bg-white hover:border-[var(--sch-brand)]`}>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">Halaman berikutnya</span>
        </Link>
      ) : null}
    </nav>
  );
}