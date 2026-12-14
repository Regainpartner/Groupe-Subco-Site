import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
const EASE_OUT = CustomEase.create("aviation-out", "0.25,1,0.5,1");

type Spec = { label: string; value: string };

type FeaturesJetFlybyProps = {
  sloganLine1?: string;
  sloganLine2?: string;
  titleStart?: string;
  titleEnd?: string;
  subtitle?: string;
  specs?: Spec[];
  cloudsSrc?: string;
  className?: string;
};

export default function FeaturesJetFlyby({
  sloganLine1,
  sloganLine2,
  titleStart,
  titleEnd,
  className = "",
}: FeaturesJetFlybyProps) {
  const line1Text = sloganLine1 || titleStart || "COMMENÇONS NOTRE RELATION";
  const line2Text = sloganLine2 || titleEnd || "EN CRÉANT DE LA VALEUR";
  const rootRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sloganContainerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const area = areaRef.current;
      const sloganContainer = sloganContainerRef.current;
      const line1 = line1Ref.current;
      const line2 = line2Ref.current;

      if (!area || !sloganContainer || !line1 || !line2) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(sloganContainer, { opacity: 1, "--reveal-pct": "100%" });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: area,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });

      // 1) Slogan reveals left-to-right via gradient & opacity sweep (0.0 to 0.6)
      tl.fromTo(
        sloganContainer,
        { "--reveal-pct": "0%", opacity: 0.2 },
        { "--reveal-pct": "120%", opacity: 1, duration: 0.6, ease: "none" },
        0,
      );

      // 2) Slogan holds full screen (0.6 to 0.75)

      // 3) Slogan exits screen by the sides (0.75 to 1.0)
      tl.to(line1, { x: "-100vw", opacity: 0, duration: 0.25, ease: EASE_OUT }, 0.75);
      tl.to(line2, { x: "100vw", opacity: 0, duration: 0.25, ease: EASE_OUT }, 0.75);
      tl.to(sloganContainer, { opacity: 0, duration: 0.2 }, 0.8);
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      aria-label="Slogan Section"
      className={`relative z-[1] ${className}`}
    >
      {/* Scroll area for pinned sticky slogan section */}
      <div ref={areaRef} className="relative h-[250vh]">
        <div ref={stageRef} data-flight className="sticky top-0 h-[100vh] w-full overflow-hidden">
          {/* Centered Grand Slogan in Dark Navy #0F1B2F */}
          <div
            ref={sloganContainerRef}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
            style={{ "--reveal-pct": "0%" } as React.CSSProperties}
          >
            <h2 className="flex flex-col items-center gap-2 text-[length:clamp(1.1rem,3.2vw,3.5rem)] font-[200] leading-tight tracking-[0.03em] sm:tracking-[0.05em] uppercase text-[#0F1B2F] max-w-full px-4">
              <div
                ref={line1Ref}
                className="inline-block whitespace-nowrap will-change-transform bg-[linear-gradient(90deg,#0F1B2F_0%,#0F1B2F_calc(var(--reveal-pct)-15%),color-mix(in_srgb,#0F1B2F_18%,transparent)_calc(var(--reveal-pct)+10%))] bg-clip-text text-transparent"
              >
                {line1Text}
              </div>
              <div
                ref={line2Ref}
                className="inline-block whitespace-nowrap will-change-transform bg-[linear-gradient(90deg,#0F1B2F_0%,#0F1B2F_calc(var(--reveal-pct)-15%),color-mix(in_srgb,#0F1B2F_18%,transparent)_calc(var(--reveal-pct)+10%))] bg-clip-text text-transparent"
              >
                {line2Text}
              </div>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
