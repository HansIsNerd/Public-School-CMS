import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-28 text-center">
      <p className="font-display text-7xl font-semibold text-gold">404</p>
      <h1 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">Halaman tidak ditemukan</h1>
      <p className="mt-4 max-w-md text-mute">
        Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Kembali ke beranda
      </Link>
    </div>
  );
}