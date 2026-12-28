import type { Metadata } from "next";
import { RiseWords } from "@/components/site/words";
import { copy } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Ateneo Celadon's website handles your information.",
  alternates: { canonical: "/privacy/" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div data-in>
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="site">
      <section className="plain-head navy wrap">
        <p className="label">Legal</p>
        <h1 data-in>
          <RiseWords text="Privacy Policy" />
        </h1>
      </section>

      <div className="policy wrap section">
        <p className="intro">
          This page covers the whole ateneoceladon.com website, including the internal recruitment
          portal that current members sign into with Google.
        </p>

        <Section title="The public website">
          <p>
            Browsing ateneoceladon.com doesn&rsquo;t collect any personal information. We use a
            privacy-friendly analytics tool to see how many people visit and which pages they read —
            it doesn&rsquo;t use cookies or any other tracking technique to identify visitors across
            sites or visits, and it doesn&rsquo;t collect personal information.
          </p>
        </Section>

        <Section title="Signing into the internal portal">
          <p>
            The internal recruitment portal, under /internal, is restricted to current Celadon
            members. Signing in uses Google&rsquo;s own sign-in flow, which shares your Google
            account&rsquo;s email address with us.
          </p>
          <p>That email is used only to:</p>
          <ul>
            <li>
              Check it against Celadon&rsquo;s current member list, to confirm you&rsquo;re allowed
              into the portal.
            </li>
            <li>
              Keep you signed in for 30 days, via a signed cookie stored in your browser, so you
              don&rsquo;t have to sign in again on every visit.
            </li>
          </ul>
          <p>
            We don&rsquo;t see your Google password, and we don&rsquo;t request access to your
            Drive, Calendar, or anything else in your account — only your email address.
          </p>
        </Section>

        <Section title="What we store">
          <p>
            The member list used for that check is a roster of Celadon member emails. We don&rsquo;t
            retain a log of sign-ins beyond the 30-day session cookie itself.
          </p>
        </Section>

        <Section title="Questions">
          <p>
            Reach out to <a href={`mailto:${copy("org_email")}`}>{copy("org_email")}</a> with any
            questions about this policy.
          </p>
        </Section>
      </div>
    </div>
  );
}
