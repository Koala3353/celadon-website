import { Button } from "@/components/site/button";
import { RiseWords } from "@/components/site/words";

export default function NotFound() {
  return (
    <div className="site">
      <section className="page-head missing field wrap">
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
        <Button href="/">Back to home</Button>
      </section>
    </div>
  );
}
