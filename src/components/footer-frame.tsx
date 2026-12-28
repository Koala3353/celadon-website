import { asset } from "@/lib/asset";

/** The portal footer's CelaSkies sky background. */
export function FooterFrame({ children }: { children: React.ReactNode }) {
  return (
    <footer className="footer-dark-text relative mt-8 overflow-hidden text-on-navy">
      {/* Both background layers fade in from transparent at the very top
              edge — the artwork itself has a hard-edged cloud shape with no
              soft entry, so without this the page's white abruptly gives way
              to solid color partway down the footer instead of blending in. */}
      <div
        aria-hidden
        className="absolute inset-0 footer-bg-mobile"
        style={{
          backgroundImage: `url(${asset("/internal/footer-osr-bg-mobile.webp")})`,
          backgroundSize: "cover",
          backgroundPosition: "top",
          maskImage: "linear-gradient(to bottom, transparent, black 20%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 20%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 footer-bg-desktop"
        style={{
          backgroundImage: `url(${asset("/internal/footer-commpub-bg.webp")})`,
          backgroundSize: "cover",
          backgroundPosition: "top",
          maskImage: "linear-gradient(to bottom, transparent, black 20%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 20%)",
        }}
      />
      <div className="relative">{children}</div>
    </footer>
  );
}
