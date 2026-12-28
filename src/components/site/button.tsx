import { SiteLink as Link } from "@/components/site-link";

/** Pill button with its arrow in a disc that drifts up and out on hover. */
export function Button({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const content = (
    <>
      {children}
      <span aria-hidden>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 12 12 4M6 4h6v6" />
        </svg>
      </span>
    </>
  );
  return external ? (
    <a className="button" href={href} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <Link className="button" href={href}>
      {content}
    </Link>
  );
}
