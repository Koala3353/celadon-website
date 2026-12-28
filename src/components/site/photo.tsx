import type { ComponentProps, CSSProperties } from "react";
import type { PhotoSource } from "@/lib/photos";

/** A photo with its resized copies. Lazy unless `priority`. */
export function Photo({
  photo,
  alt,
  sizes,
  priority,
  ...rest
}: {
  photo: PhotoSource;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
} & Omit<ComponentProps<"img">, "src" | "srcSet" | "alt" | "sizes">) {
  return (
    // next/image can't resize on a static host; the copies come from
    // scripts/build-photos.mjs instead.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={photo.srcSet ? sizes : undefined}
      width={photo.width}
      height={photo.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? undefined : "async"}
      {...rest}
    />
  );
}
