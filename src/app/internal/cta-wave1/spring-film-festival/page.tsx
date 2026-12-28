import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { SkeletonImage } from "@/components/ui/skeleton-image";
import { ClosedBanner } from "@/components/internal/closed-banner";
import { RichParagraphs } from "@/components/internal/rich-text";
import { BackLink } from "@/components/internal/back-link";
import { Timeline } from "@/components/internal/timeline";
import { ListAccordion } from "@/components/internal/list-accordion";
import { PhotoCarousel } from "@/components/photo-carousel";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";
import { SPRING_FILM_FESTIVAL } from "@/lib/cta-projects";

// Served from src/fonts rather than fetched from Google Fonts at build
// time — see src/fonts/README.md.
const lora = localFont({
  src: [{ path: "../../../../fonts/lora/lora-normal.woff2", weight: "700", style: "normal" }],
  variable: "--font-sff-heading",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});
const ebGaramond = localFont({
  src: [
    { path: "../../../../fonts/eb-garamond/eb-garamond-normal.woff2", weight: "400 700", style: "normal" },
    { path: "../../../../fonts/eb-garamond/eb-garamond-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-sff-letter",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});
const dancingScript = localFont({
  src: [{ path: "../../../../fonts/dancing-script/dancing-script-normal.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-sff-script",
  fallback: ["cursive"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Spring Film Festival — Core Team Applications",
  robots: { index: false, follow: false },
};

// SFF's own doc only styles two things away from its default body font: its
// headings (Lora, in the doc's own gold, #ecbf58) and the PM letter — set in
// EB Garamond, with the salutation/signoff name in a cursive Dancing Script
// accent (#970708) — scoped to just this page via CSS variables below.

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

// The doc's own "divided into three events" line is followed by its own set
// of photos for each one — reproduced here as a card per event (label and
// description above a small carousel of that event's own photos) instead of
// plain text bullets, so each event's own pictures are actually visible.
const EVENTS = [
  {
    label: "Gala Night",
    description: "Features performances of dancing, singing, and musical talents.",
    alt: "A performance at a past Spring Film Festival Gala Night",
    photos: [
      "/internal/cta-wave1/sff-gala-night-2.webp",
      "/internal/cta-wave1/sff-gala-night-1.webp",
      "/internal/cta-wave1/sff-gala-night-3.webp",
    ],
  },
  {
    label: "Workshop Day",
    description: "Places cultural workshops in the spotlight.",
    alt: "A cultural workshop at a past Spring Film Festival Workshop Day",
    photos: [
      "/internal/cta-wave1/sff-workshop-day-1.webp",
      "/internal/cta-wave1/sff-workshop-day-2.webp",
      "/internal/cta-wave1/sff-workshop-day-3.webp",
      "/internal/cta-wave1/sff-workshop-day-4.webp",
      "/internal/cta-wave1/sff-workshop-day-5.webp",
    ],
  },
  {
    label: "Culminating Night",
    description: "Concludes the SFF through workshops and performances.",
    alt: "A performance at a past Spring Film Festival Culminating Night",
    photos: [
      "/internal/cta-wave1/sff-culminating-night-3.webp",
      "/internal/cta-wave1/sff-culminating-night-2.webp",
      "/internal/cta-wave1/sff-culminating-night-1.webp",
    ],
  },
];

function Heading({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <h2
      className="text-xl font-bold sm:text-2xl [font-family:var(--font-sff-heading)] [color:#ecbf58]"
      style={color ? { color } : undefined}
      data-reveal
    >
      {children}
    </h2>
  );
}

export default function SpringFilmFestivalProjectPage() {
  const project = SPRING_FILM_FESTIVAL;
  const [appFaqs, projectFaqs] = [project.faqs.slice(0, 1), project.faqs.slice(1)];

  return (
    <div
      className={cn(lora.variable, ebGaramond.variable, dancingScript.variable)}
      style={
        {
          "--dept-accent": project.accent.base,
          "--dept-tint": project.accent.tint,
          "--dept-ink": project.accent.ink,
        } as React.CSSProperties
      }
    >
      <section className="relative overflow-hidden bg-dept-tint text-dept-ink">
        <ClosedBanner>Wave 1 Core Team Applications are now closed.</ClosedBanner>
        <h1 className="sr-only">{project.name}</h1>
        <BackLink href="/internal/cta-wave1" label="All Projects" />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 85% 0%, color-mix(in srgb, var(--dept-accent) 20%, transparent) 0%, transparent 65%)",
          }}
        />
        <Reveal>
          <Image
            src={asset(project.heroImage.src)}
            alt={project.heroImage.alt}
            width={1920}
            height={1080}
            priority
            data-reveal
            className="max-h-[60vh] w-full object-cover"
          />
        </Reveal>
        <Container className="relative flex flex-col items-center gap-5 pb-10 pt-12 text-center sm:pb-14 sm:pt-16">
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-5">
            <p className="prose-body text-lg text-dept-ink/80" data-reveal>
              {project.about}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Letter from the PMs */}
      <section className="bg-white py-8 sm:py-10">
        <Container>
          <Reveal className="mx-auto grid w-full max-w-4xl gap-8 md:grid-cols-[1fr_1.3fr] md:items-start">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[var(--shadow-md)]" data-reveal>
              <Image
                src={asset("/internal/cta-wave1/hub-sff-1.webp")}
                alt="The Spring Film Festival core team posing on stage at Shangri-La Plaza"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <p
                className="flex items-center gap-2 text-2xl font-bold sm:text-3xl [font-family:var(--font-sff-script)] [color:#970708]"
                data-reveal
              >
                <span aria-hidden>💌</span> Dear Aspiring Applicants,
              </p>
              <RichParagraphs
                paragraphs={project.letter}
                className="flex flex-col gap-4 [font-family:var(--font-sff-letter)]"
                paragraphClassName="prose-body text-dept-ink/80"
              />
              <p className="text-right" data-reveal>
                <span className="prose-body font-bold [font-family:var(--font-sff-letter)] [color:#970708]">
                  {project.letterSignoff.highlighted}
                </span>
                <br />
                <span className="prose-body text-dept-ink text-lg [font-family:var(--font-sff-script)]">
                  {project.letterSignoff.name}
                </span>
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* What is the Spring Film Festival? */}
      <section className="bg-dept-tint py-8 sm:py-10">
        <Container>
          <Reveal className="mx-auto grid w-full max-w-5xl gap-8 md:grid-cols-[1.2fr_1fr] md:items-start md:gap-10">
            <div className="flex flex-col gap-4 text-left">
              <Heading>{project.whatIsIt.heading}</Heading>
              <RichParagraphs
                paragraphs={project.whatIsIt.body.slice(0, -1)}
                className="flex flex-col gap-4"
                paragraphClassName="prose-body text-dept-ink/80"
              />
            </div>
            <PhotoCarousel
              photos={(project.whatIsIt.images ?? []).map((img) => ({ src: asset(img.src) }))}
              alt={project.whatIsIt.heading}
              className="aspect-[4/3] w-full rounded-2xl shadow-[var(--shadow-md)]"
            />
          </Reveal>

          <Reveal stagger={80} className="mx-auto mt-8 grid w-full max-w-5xl gap-6 sm:grid-cols-3">
            {EVENTS.map((event) => (
              <div key={event.label} data-reveal>
                <p className="prose-body font-bold [font-family:var(--font-sff-heading)] [color:#ecbf58]">
                  {event.label}
                </p>
                {/* min-h reserves space for the longest description (2
                    lines) so all three photos start at the same height
                    regardless of how many lines any one card's text wraps
                    to. */}
                <p className="prose-body mb-3 min-h-[2.8rem] text-sm text-dept-ink/80">{event.description}</p>
                <PhotoCarousel
                  photos={event.photos.map((src) => asset(src))}
                  alt={event.alt}
                  className="aspect-[4/3] w-full rounded-2xl shadow-[var(--shadow-md)]"
                />
              </div>
            ))}
          </Reveal>

          <Reveal className="mx-auto mt-8 w-full max-w-5xl text-left">
            <RichParagraphs
              paragraphs={project.whatIsIt.body.slice(-1)}
              className="flex flex-col gap-4"
              paragraphClassName="prose-body text-dept-ink/80"
            />
          </Reveal>
        </Container>
      </section>

      {/* Vision & Thrust */}
      <section className="bg-white py-8 sm:py-10">
        <Container>
          <Reveal className="mx-auto grid w-full max-w-5xl gap-8 md:grid-cols-[1fr_1.2fr] md:items-start md:gap-10">
            <div className="relative hidden aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[var(--shadow-md)] md:block" data-reveal>
              <Image
                src={asset("/internal/cta-wave1/hub-sff-4.webp")}
                alt="Core team members practicing Chinese calligraphy at a past Spring Film Festival"
                fill
                sizes="40vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-3 text-left">
              <Heading>🏮 Vision & Thrust</Heading>
              <RichParagraphs
                paragraphs={project.vision}
                className="flex flex-col gap-4"
                paragraphClassName="prose-body text-dept-ink/80"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Timeline */}
      <section className="bg-white py-8 sm:py-10">
        <Container>
          <Reveal className="mx-auto w-full max-w-2xl text-left">
            <Heading>📌 Project Timeline</Heading>
            <p className="prose-body mt-3 font-bold text-dept-ink" data-reveal>
              Project Planning, Execution, and Evaluation
            </p>
          </Reveal>
          <Reveal className="mx-auto mt-10 w-full max-w-3xl">
            <Timeline items={project.timeline} columns={2} />
          </Reveal>
          <Reveal className="mx-auto mt-4 w-full max-w-3xl text-left">
            <p className="prose-body text-sm italic text-muted-foreground" data-reveal>
              * All dates are tentative and are subject to change.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Committees */}
      <section className="bg-dept-tint py-8 sm:py-10">
        <Container>
          <Reveal className="mx-auto w-full max-w-3xl text-left">
            <Heading>👥 Core Team Committees</Heading>
            <p className="prose-body mt-3 text-muted-foreground" data-reveal>
              The seven committees of the Spring Film Festival make up the different teams that help the
              Spring Film Festival reach its project goals, each having distinct yet complementary
              responsibilities. Found below are the descriptions, expectations, and common responsibilities of
              each committee.
            </p>
          </Reveal>
          <Reveal className="mx-auto mt-10 w-full max-w-3xl">
            <ListAccordion groups={project.committees} />
          </Reveal>
        </Container>
      </section>

      {/* FAQs */}
      <section className="bg-white py-8 sm:py-10">
        <Container>
          <Reveal className="mx-auto w-full max-w-3xl">
            <Heading>❓ FAQs</Heading>
            <p className="prose-body mt-4 font-bold text-dept-ink" data-reveal>
              Application-Related Questions
            </p>
            <div className="mt-4 flex flex-col gap-6">
              {appFaqs.map((faq) => (
                <div key={faq.q} data-reveal>
                  <p className="font-bold [color:#970708]">{faq.q}</p>
                  <RichParagraphs
                    paragraphs={faq.a}
                    className="mt-1.5 flex flex-col gap-2"
                    paragraphClassName="prose-body text-muted-foreground"
                  />
                </div>
              ))}
            </div>
            <p className="prose-body mt-8 font-bold text-dept-ink" data-reveal>
              Project-Related Questions
            </p>
            <div className="mt-4 flex flex-col gap-6">
              {projectFaqs.map((faq) => (
                <div key={faq.q} data-reveal>
                  <p className="font-bold [color:#970708]">{faq.q}</p>
                  <RichParagraphs
                    paragraphs={faq.a}
                    className="mt-1.5 flex flex-col gap-2"
                    paragraphClassName="prose-body text-muted-foreground"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Flat white — last section, footer sits directly below. */}
      <section className="bg-white py-8 sm:py-10">
        <Container>
          <Reveal className="mx-auto w-full max-w-3xl text-left">
            <Heading color="#970708">✉️ Contact Us</Heading>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {project.contacts.map((contact) => (
                <div key={contact.name} className="flex flex-col items-center gap-2 text-center" data-reveal>
                  {contact.photo ? (
                    <SkeletonImage
                      src={asset(contact.photo)}
                      alt={contact.name}
                      width={112}
                      height={112}
                      containerClassName="h-28 w-28 rounded-full"
                      className="h-28 w-28 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-28 w-28 items-center justify-center rounded-full bg-dept-accent/15">
                      <span className="display text-2xl text-dept-ink/60">{initials(contact.name)}</span>
                    </div>
                  )}
                  <p className="font-bold text-dept-ink">{contact.name}</p>
                  <p className="text-sm text-muted-foreground">{contact.role}</p>
                  <p className="text-sm">
                    {contact.facebook && (
                      <a
                        href={contact.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn("text-link underline-offset-2 hover:underline")}
                      >
                        Facebook
                      </a>
                    )}
                    {contact.facebook && contact.email && " | "}
                    {contact.email && (
                      <a href={`mailto:${contact.email}`} className="text-link underline-offset-2 hover:underline">
                        Email
                      </a>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

    </div>
  );
}
