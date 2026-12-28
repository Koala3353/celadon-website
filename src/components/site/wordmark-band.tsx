import { Photo } from "@/components/site/photo";
import { photo } from "@/lib/photos";

/**
 * The brandbook's wordmark marquee. It moves with the reader's own scrolling
 * rather than on a timer, so there is never anything to pause.
 */
export function WordmarkBand() {
  const mark = photo("/brand/celadon-wordmark-white.png");
  return (
    <div className="band" aria-hidden>
      <div>
        {Array.from({ length: 18 }, (_, i) => (
          <Photo key={i} photo={mark} alt="" sizes="180px" />
        ))}
      </div>
    </div>
  );
}
