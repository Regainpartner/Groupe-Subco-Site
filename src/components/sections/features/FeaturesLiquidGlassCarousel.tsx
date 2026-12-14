import { lazy, Suspense, useEffect, useRef, useState } from "react";
import PartnerSlidesLite from "@/components/library/osmo/sliders/PartnerSlidesLite";
import { partners } from "@/content/partners";
import { isLite } from "@/lib/lite";

// La version 3D (lentille de verre) n'est téléchargée que sur desktop.
const LiquidGlassCarousel = lazy(() => import("@/components/library/osmo/sliders/LiquidGlassCarousel"));

type FeaturesLiquidGlassCarouselProps = {
  className?: string;
};

export default function FeaturesLiquidGlassCarousel({
  className = "",
}: FeaturesLiquidGlassCarouselProps) {
  const rootRef = useRef<HTMLElement>(null);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);
  const [controlledIndex, setControlledIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const blockNum = Number(entry.target.getAttribute("data-block-number"));
            if (blockNum >= 1 && blockNum <= partners.length) {
              setControlledIndex(blockNum - 1);
            }
          }
        });
      },
      {
        rootMargin: "-50% 0px -50% 0px",
      }
    );

    blocksRef.current.forEach((block) => {
      if (block) observer.observe(block);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const section = rootRef.current;
    if (!section) return;

    const navObserver = new IntersectionObserver(
      ([entry]) => {
        const navEl = document.querySelector<HTMLElement>(".group\\/nav");
        if (navEl) {
          if (entry.isIntersecting) {
            navEl.dataset.tone = "light";
          } else {
            delete navEl.dataset.tone;
          }
        }
      },
      { threshold: 0 }
    );

    navObserver.observe(section);
    return () => navObserver.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Nos partenaires"
      data-nav-tone="light"
      // Desktop : 1 écran par partenaire. Cellulaire : 0,6 écran, pour ne pas
      // faire défiler 8 écrans complets juste pour 7 logos.
      style={{ "--blk": isLite ? "60svh" : "100vh", height: `calc(${partners.length} * var(--blk) + 100vh)` } as React.CSSProperties}
      className={`relative z-[1] bg-[#F6F4F0] ${className}`}
    >
      {/* Sticky container for the carousel */}
      <div className="sticky top-0 h-[100vh] w-full overflow-hidden bg-[#F6F4F0]">
        <div
          aria-hidden="false"
          className="absolute inset-0 z-20 flex h-full w-full items-center justify-center opacity-100 bg-[#F6F4F0]"
        >
          {isLite ? (
            <PartnerSlidesLite items={partners} index={controlledIndex} />
          ) : (
            <Suspense fallback={<PartnerSlidesLite items={partners} index={controlledIndex} />}>
              <LiquidGlassCarousel
                items={partners}
                controlledIndex={controlledIndex}
                wheel="off"
                className="h-full w-full bg-transparent"
              />
            </Suspense>
          )}
        </div>
      </div>

      {/* Un bloc invisible par partenaire : quand le bloc passe au milieu de l'écran, le carrousel change. */}
      <div aria-hidden="true" className="pointer-events-none -mt-[50vh]">
        {partners.map((_, i) => i + 1).map((num) => (
          <div
            key={num}
            data-block-number={num}
            ref={(el) => {
              blocksRef.current[num - 1] = el;
            }}
            className="h-[var(--blk)] w-full invisible"
          />
        ))}
      </div>
    </section>
  );
}
