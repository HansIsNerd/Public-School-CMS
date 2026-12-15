"use client";

import Link from "next/link";
import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="container-page flex flex-col items-center py-28 text-center">
      <TriangleAlert className="h-12 w-12 text-gold" aria-hidden="true" />
      <h1 className="font-display mt-6 text-3xl font-semibold sm:text-4xl">Terjadi kendala saat memuat halaman</h1>
      <p className="mt-4 max-w-md text-mute">
        Kami belum dapat menampilkan konten ini. Silakan coba lagi, atau kembali ke beranda.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">
          Coba lagi
        </button>
        <Link href="/" className="btn btn-outline text-brand">
          Ke beranda
        </Link>
      </div>
    </div>
  );
}