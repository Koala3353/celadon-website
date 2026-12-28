import Image from "next/image";
import { asset } from "@/lib/asset";

/**
 * The opening of a portal page. It stays in place while the page's `.sheet`
 * slides up over it. `heroImage` is artwork with the title lettered into it,
 * so the real heading is for screen readers only; `backgroundImage` is a
 * plain picture with the title set on top.
 */
export function SkyHero({
  title,
  heroImage,
  backgroundImage,
}: {
  title: string;
  heroImage?: { src: string; alt: string };
  backgroundImage?: string;
}) {
  if (heroImage) {
    return (
      <section className="cover">
        <h1 className="sr-only">{title}</h1>
        <Image src={asset(heroImage.src)} alt={heroImage.alt} width={1920} height={1080} priority />
      </section>
    );
  }
  return (
    <section
      className="cover cover-photo wrap"
      style={
        backgroundImage
          ? {
              backgroundImage: `linear-gradient(to top, rgb(15 40 82 / 0.8), rgb(27 58 107 / 0.35)), url(${asset(backgroundImage)})`,
            }
          : undefined
      }
    >
      <h1 className="sky-display">{title}</h1>
    </section>
  );
}
