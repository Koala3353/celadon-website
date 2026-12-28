import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

/**
 * The CelaSkies hero band — used only on the dept-apps hub
 * (/internal/dept-apps). Individual department pages use DeptHero instead,
 * themed by their own accent color rather than this sky palette.
 *
 * `heroImage`, when given the actual branded CelaSkies banner, runs full-
 * width above the text instead of the generated wordmark+motifs — that
 * artwork already carries the "Celadon / Deputy Applications" title, so
 * showing the script wordmark on top of it would just repeat it.
 */
export function SkyHero({
  eyebrow,
  title,
  description,
  heroImage,
  backgroundImage,
  plain,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  heroImage?: { src: string; alt: string };
  /** A photo behind the usual title/description text, in place of the
   * sky-field gradient — unlike `heroImage`, the text still renders on top. */
  backgroundImage?: string;
  /** Drop the sky-field gradient, grid, and cloud/crane/airplane motifs
   * entirely, leaving just the eyebrow/title text on a plain background. */
  plain?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section
      className={cn("relative overflow-hidden text-sky-navy", !backgroundImage && !plain && "sky-field")}
      style={
        backgroundImage
          ? { backgroundImage: `url(${asset(backgroundImage)})`, backgroundSize: "cover", backgroundPosition: "center" }
          : undefined
      }
    >
      {/* Institutional hairline grid, same technique as the public site's
          navy hero bands, so the two heroes read as the same family. */}
      {!heroImage && !backgroundImage && !plain && <div className="absolute inset-0 sky-grid" />}
      {backgroundImage && <div className="absolute inset-0 bg-sky-navy/45" aria-hidden />}

      {/* The banner artwork carries the title as lettering, so the page still
          needs a real heading for screen readers. */}
      {heroImage && <h1 className="sr-only">{title}</h1>}

      {heroImage ? (
        <Reveal>
          <Image
            src={asset(heroImage.src)}
            alt={heroImage.alt}
            width={1920}
            height={1080}
            priority
            data-reveal
            className="max-h-[70vh] w-full object-cover"
          />
        </Reveal>
      ) : (
        !backgroundImage &&
        !plain && (
          <>
            <Image
              src={asset("/internal/motif-cloud-real.webp")}
              alt=""
              width={442}
              height={392}
              aria-hidden
              className="pointer-events-none absolute -bottom-6 left-[-8%] h-32 w-[45%] object-contain opacity-70 sm:h-40"
            />
            <Image
              src={asset("/internal/motif-cloud-real.webp")}
              alt=""
              width={442}
              height={392}
              aria-hidden
              className="pointer-events-none absolute -bottom-10 right-[-10%] h-36 w-[50%] scale-x-[-1] object-contain opacity-60 sm:h-48"
            />
            <Image
              src={asset("/internal/motif-crane-real.webp")}
              alt=""
              width={262}
              height={203}
              aria-hidden
              className="pointer-events-none absolute right-[8%] top-10 h-14 w-auto object-contain opacity-40 sm:h-20"
            />
            <Image
              src={asset("/internal/motif-paper-airplanes-real.webp")}
              alt=""
              width={278}
              height={272}
              aria-hidden
              className="pointer-events-none absolute left-[6%] top-16 h-10 w-auto -rotate-6 object-contain opacity-40 sm:h-14"
            />
          </>
        )
      )}

      {(!heroImage || description || children) && (
        <Container className={heroImage ? "relative py-12 sm:py-16" : "relative py-24 sm:py-32"}>
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
            {!heroImage && eyebrow && (
              <span
                className="sky-display eyebrow rounded-full bg-white/60 px-4 py-1.5 text-sky-navy/80 ring-1 ring-inset ring-white/70 backdrop-blur-sm"
                data-reveal
              >
                {eyebrow}
              </span>
            )}
            {!heroImage && (
              <h1
                className="sky-display text-5xl font-semibold tracking-tight text-sky-navy sm:text-7xl"
                data-reveal
              >
                {title}
              </h1>
            )}
            {description && (
              <p
                className={cn(
                  "prose-body max-w-xl text-lg",
                  backgroundImage ? "text-white/90" : "text-sky-navy/80"
                )}
                data-reveal
              >
                {description}
              </p>
            )}
            {children && (
              <div className="mt-2" data-reveal>
                {children}
              </div>
            )}
          </Reveal>
        </Container>
      )}

      {/* Soft fade into whatever tinted body follows, so the hero and the
          page below read as one continuous surface instead of a hard seam. */}
      {!heroImage && !backgroundImage && !plain && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-white/70"
        />
      )}
    </section>
  );
}
