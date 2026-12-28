import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { SkyHero } from "@/components/internal/sky-hero";
import { SkeletonImage } from "@/components/ui/skeleton-image";
import { asset } from "@/lib/asset";
import { DEPARTMENTS, EBCB_LEADERSHIP, type DeptContact } from "@/lib/deputy-departments";

export const metadata: Metadata = {
  title: "EBCB Directory",
  robots: { index: false, follow: false },
};

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function ContactCard({ contact }: { contact: DeptContact }) {
  return (
    <div data-reveal className="person">
      <div className="person-photo">
        {contact.photo ? (
          <SkeletonImage
            src={asset(contact.photo)}
            alt={contact.name}
            fill
            sizes="(min-width: 860px) 260px, 45vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="sky-display text-4xl text-sky-navy/60">{initials(contact.name)}</span>
          </div>
        )}
      </div>
      <div className="person-text">
        <p className="font-bold text-sky-navy">{contact.name}</p>
        <p className="text-sm text-muted-foreground">{contact.role}</p>
        <p className="text-sm">
          {contact.facebook && (
            <a
              href={contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link underline-offset-2 hover:underline"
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
    </div>
  );
}

/** One department: its name stays beside its people while they scroll. */
function Team({ emoji, heading, contacts }: { emoji: string; heading: string; contacts: DeptContact[] }) {
  return (
    <section className="team">
      <h2 className="sky-display font-semibold text-sky-navy">
        <span aria-hidden>{emoji}</span> {heading}
      </h2>
      <Reveal stagger={60} className="people">
        {contacts.map((contact) => (
          <ContactCard key={contact.name} contact={contact} />
        ))}
      </Reveal>
    </section>
  );
}

export default function EbcbDirectoryPage() {
  return (
    <>
      <SkyHero title="EBCB Directory" backgroundImage="/internal/ebcb/directory-hero.webp" />

      <div className="sheet band-y wrap bg-white">
        <div className="teams">
          <Team emoji="👑" heading="Office of the President" contacts={EBCB_LEADERSHIP} />
          {DEPARTMENTS.map((dept) => (
            <Team
              key={dept.slug}
              emoji={dept.emoji}
              heading={`${dept.fullName} Department`}
              // The directory is EBCB-only — a department's own page is where
              // its Managers (e.g. COMMPUB's) get listed, grouped separately.
              contacts={dept.contacts.filter((c) => !c.groupLabel?.includes("Managers"))}
            />
          ))}
        </div>
      </div>
    </>
  );
}
