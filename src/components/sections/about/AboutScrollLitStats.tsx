import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import { useInView } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import { EASE_OUT } from "@/components/kit/SplitReveal";
import { isLite } from "@/lib/lite";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
const OUT = CustomEase.create("aviation-out", "0.25,1,0.5,1");

type Stat = { value: string; unit?: string; label: string };

type AboutScrollLitStatsProps = {
  label?: string;
  description?: string;
  stats?: Stat[];
  primaryButton?: { text: string; href: string };
  className?: string;
};

const STOPS: [number, number][] = [
  [0, 0],
  [2, 5.2],
  [7.4, 10.3],
  [15.6, 15.5],
  [25.9, 20.7],
  [37.6, 25.8],
  [50, 31],
  [62.4, 36.2],
  [74.1, 41.3],
  [84.4, 46.5],
  [92.6, 51.7],
  [98, 56.8],
  [100, 62],
];
const RAMP = `linear-gradient(180deg, ${STOPS.map(([a, at]) => `color-mix(in srgb, var(--sky-about) ${a}%, transparent) ${at}%`).join(", ")}, var(--sky-about-2) 82%, var(--sky-1) 100%)`;

export default function AboutScrollLitStats({
  label = "About Altavento",
  description = "Six decades building aircraft that fly further, climb higher and land quieter than anything else in the sky.",
  stats = [
    { value: "1958", label: "First flight, Altavento I" },
    { value: "06", label: "Aircraft in today's family" },
    { value: "8,200", unit: "nm", label: "Longest range, V800" },
  ],
  primaryButton = { text: "Explore the fleet", href: "#fleet" },
  className = "",
}: AboutScrollLitStatsProps) {
  const rootRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const rowOn = useInView(rowRef, { once: true, margin: "0px 0px -10% 0px" });
  const words = description.split(" ").filter(Boolean);

  useGSAP(
    () => {
      const text = textRef.current;
      if (!text || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({ scrollTrigger: { trigger: text, start: "top 85%", end: "bottom 45%", scrub: true } })
        .from(text.querySelectorAll("[data-char]"), { opacity: 0.15, duration: 0.6, ease: OUT, stagger: { each: 0.04 } });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} aria-label={label} style={{ backgroundImage: RAMP }} className={`relative z-[1] ${className}`}>
      <div className="px-[var(--gutter)] pt-[14vh] pb-[16vh] md:pt-[20vh] md:pb-[22vh]">
        <div className="w-full">
          <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3} className="mb-[26px]">
            <p className="text-[length:var(--text-label)] tracking-[0.3em] text-deep-foreground/70 uppercase">{label}</p>
          </BlurReveal>
          <div ref={textRef} className="max-w-[1180px] text-[length:var(--text-h3)] font-light leading-[1.22] tracking-[0.05em] uppercase">
            <p className="sr-only">{description}</p>
            <div aria-hidden="true">
              {words.map((word, w) => (
                <Fragment key={w}>
                  {isLite ? (
                    // Cellulaire : le texte s'allume mot par mot (≈ 25 éléments au lieu de ≈ 150 lettres).
                    <div data-char className="inline-block whitespace-nowrap">
                      {word}
                    </div>
                  ) : (
                    <div className="inline-block whitespace-nowrap">
                      {Array.from(word).map((char, c) => (
                        <div key={c} data-char className="inline-block">
                          {char}
                        </div>
                      ))}
                    </div>
                  )}
                  {w < words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </div>
          </div>
          <div ref={rowRef} className="mt-[7vh] grid grid-cols-2 items-end gap-x-[3vw] gap-y-[28px] border-t border-hairline pt-[22px] lg:grid-cols-[repeat(3,minmax(0,1fr))_auto] lg:gap-y-[3vw]">
            {stats.map((stat, i) => (
              <BlurReveal key={stat.label} y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3 + i * 0.1} show={rowOn} className="flex flex-col gap-[10px] text-soft">
                <p className="text-[length:var(--text-stat)] font-[250] leading-none tracking-[0.04em] text-deep-foreground">
                  {stat.value}
                  {stat.unit ? <small className="ml-[6px] text-[0.4em] tracking-[0.2em]">{stat.unit}</small> : null}
                </p>
                <p className="text-[length:var(--text-label)] tracking-[0.3em] uppercase">{stat.label}</p>
              </BlurReveal>
            ))}
            <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3 + stats.length * 0.1} show={rowOn} className="col-span-full justify-self-start lg:col-auto">
              <a href={primaryButton.href} className="btn-link">
                {primaryButton.text}
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                  <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </BlurReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
