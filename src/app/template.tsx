import { MotionRoot } from "@/components/site/motion-root";
import { PageTransition } from "@/components/site/page-transition";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <PageTransition>
      {children}
      <MotionRoot />
    </PageTransition>
  );
}
