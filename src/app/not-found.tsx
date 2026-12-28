import { SiteLink as Link } from "@/components/site-link";
import { RiseWords } from "@/components/site/words";

export default function NotFound() {
  return (
    <div className="site">
      <section className="plain-head missing navy wrap">
        <div>
          <p className="label">Error 404</p>
          <h1 data-in>
            <RiseWords text="This page doesn't exist" />
          </h1>
        </div>
        <p className="intro">
          The link may be out of date, or the page may have moved. Everything Celadon publishes is
          reachable from the main navigation.
        </p>
        <Link className="button" href="/">
          Back to home
        </Link>
      </section>
    </div>
  );
}
