import { ViewTransition } from "react";

/** Slides the next page over the last one; see `.page` in site.css. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
