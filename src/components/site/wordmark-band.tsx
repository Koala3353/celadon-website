import { Photo } from "@/components/site/photo";
import { photo } from "@/lib/photos";

/** The brandbook's wordmark marquee: two identical halves, so it loops cleanly. */
export function WordmarkBand() {
  const mark = photo("/brand/celadon-wordmark-white.png");
  return (
    <div className="band field" aria-hidden>
      <div>
        {Array.from({ length: 20 }, (_, i) => (
          <Photo key={i} photo={mark} alt="" sizes="180px" />
        ))}
      </div>
    </div>
  );
}
