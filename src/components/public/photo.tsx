import type { Img } from "@/modules/public/data";

type PhotoProps = {
  image: Img | null | undefined;
  className?: string;
  alt?: string;
  priority?: boolean;
};

export function Photo({ image, className = "", alt, priority = false }: PhotoProps) {
  if (!image) {
    return (
      <div
        aria-hidden="true"
        className={`bg-gradient-to-br from-[#1d4a8f] via-[#12356b] to-[#0b2145] ${className}`}
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      alt={alt ?? image.alt ?? ""}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}