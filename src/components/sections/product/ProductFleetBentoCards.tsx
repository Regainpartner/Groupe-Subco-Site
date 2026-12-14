import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import { useInView } from "motion/react";
import SplitReveal, { EASE_OUT } from "@/components/kit/SplitReveal";
import BlurReveal from "@/components/kit/BlurReveal";
import { localMediaSrc } from "@/components/kit/mediaSrc";

gsap.registerPlugin(ScrollTrigger, CustomEase);
const OUT = CustomEase.create("aviation-out", "0.25,1,0.5,1");

const media = "https://storage.googleapis.com/webild/default/templates/private-jets";

type FleetItem = { title: string; tag: string; description: string; meta: string; imageSrc: string; imageAlt: string; focus?: string; href?: string; linkText?: string };

type ProductFleetBentoCardsProps = {
  label?: string;
  count?: string;
  title?: string;
  description?: string;
  items?: FleetItem[];
  className?: string;
};

const defaultItems: FleetItem[] = [
  { title: "V800", tag: "Ultra-long-range", description: "The world's longest-range business jet.", meta: "Range 8,200 nm · High-speed cruise Mach 0.90", imageSrc: `${media}/fleet-1.webp`, imageAlt: "Altavento V800 over emerald water", focus: "48% 50%", href: "#contact" },
  { title: "V700", tag: "Ultra-long-range", description: "Business aviation's most spacious cabin.", meta: "Range 7,750 nm · High-speed cruise Mach 0.90", imageSrc: `${media}/fleet-2.webp`, imageAlt: "Altavento V700 over a braided river", focus: "58% 50%", href: "#contact" },
  { title: "V600", tag: "Large cabin", description: "Award-winning style and technology.", meta: "Range 6,600 nm · High-speed cruise Mach 0.90", imageSrc: `${media}/fleet-3.webp`, imageAlt: "Altavento V600 over rippled sand flats", focus: "46% 50%", href: "#contact" },
  { title: "V500", tag: "Large cabin", description: "Next-generation performance and efficiency.", meta: "Range 5,300 nm · High-speed cruise Mach 0.90", imageSrc: `${media}/fleet-4.webp`, imageAlt: "Altavento V500 over the coastline", focus: "55% 50%", href: "#contact" },
  { title: "V400", tag: "Large cabin", description: "A breakthrough of speed and efficiency.", meta: "Range 4,200 nm · High-speed cruise Mach 0.88", imageSrc: `${media}/fleet-5.webp`, imageAlt: "Altavento V400 over a mountain range", focus: "40% 50%", href: "#contact" },
  { title: "V300", tag: "Super-midsize", description: "Super-midsize flight, elevated.", meta: "Range 3,600 nm · High-speed cruise Mach 0.84", imageSrc: `${media}/fleet-6.webp`, imageAlt: "Altavento V300 over open water", focus: "62% 50%", href: "#contact" },
];

const spanFor = (i: number, n: number) => {
  const k = i % 6;
  const left = n - (i - k);
  if (k === 0) return left === 1 ? "md:col-span-full lg:col-span-12 lg:row-span-2" : "md:col-span-full lg:col-span-7 lg:row-span-2";
  if (k < 3) return left === 2 ? "lg:col-span-5 lg:row-span-2" : "lg:col-span-5";
  const inRow = Math.min(left - 3, 3);
  const full = k === 5 || (inRow === 1 && k === 3) ? "md:col-span-full " : "";
  return full + (inRow === 3 ? "lg:col-span-4" : inRow === 2 ? "lg:col-span-6" : "lg:col-span-12");
};

export default function ProductFleetBentoCards({
  label = "The fleet",
  count = "06 aircraft",
  title = "Sky leaders",
  description = "Six aircraft, one family. Built on the same technology and the same cabin language, so whichever you choose, it already feels familiar.",
  items = defaultItems,
  className = "",
}: ProductFleetBentoCardsProps) {
  const ref = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const eyebrowOn = useInView(eyebrowRef, { once: true, margin: "0px 0px -10% 0px" });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-fleet-card]", ref.current);
        gsap.set(cards, { y: 70, autoAlpha: 0 });
        ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.12, ease: OUT, overwrite: true }),
        });
      });
    },
    { scope: ref, dependencies: [items.length] },
  );

  return (
    <section ref={ref} aria-label={title} className={`relative z-[1] bg-deep px-[var(--gutter)] py-[var(--section-space)] text-deep-foreground in-data-[gl=on]:bg-transparent ${className}`}>
      <div ref={eyebrowRef} className="flex justify-between border-b border-[color-mix(in_srgb,var(--deep-foreground)_16%,transparent)] pb-[20px] text-[length:var(--text-label)] tracking-[0.3em] text-soft uppercase">
        <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3} show={eyebrowOn}>
          {label}
        </BlurReveal>
        <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.4} show={eyebrowOn}>
          {count}
        </BlurReveal>
      </div>
      <div className="mt-[28px] mb-[clamp(32px,4vw,56px)] flex flex-col items-start gap-[4vw] lg:flex-row lg:items-end lg:justify-between">
        <SplitReveal as="h2" text={title} className="text-[length:var(--text-h2)] leading-[1.02] font-[250] tracking-[0.04em] uppercase" />
        <SplitReveal mode="lines" text={description} className="max-w-[340px] text-[length:var(--text-body)] leading-[1.6] text-[color-mix(in_srgb,var(--deep-foreground)_60%,transparent)] [font-variation-settings:normal]" />
      </div>
      <div className="grid auto-rows-[72vw] grid-cols-1 gap-[var(--gap)] md:auto-rows-[44vw] md:grid-cols-2 lg:auto-rows-[clamp(200px,19vw,320px)] lg:grid-cols-12">
        {items.map((item, i) => {
          const big = i % 6 === 0;
          return (
            <article key={item.title} data-fleet-card className={`kit-card group [font-variation-settings:'wdth'_82] ${spanFor(i, items.length)}`}>
              <img src={localMediaSrc(item.imageSrc)} alt={item.imageAlt} loading="lazy" decoding="async" style={{ objectPosition: item.focus ?? "50% 50%" }} className="absolute inset-0 size-full object-cover transition-[scale] duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-[1.04]" />
              <div aria-hidden="true" className="absolute inset-0 [background:linear-gradient(180deg,color-mix(in_srgb,black_42%,transparent)_0%,transparent_26%),linear-gradient(0deg,color-mix(in_srgb,var(--scrim)_92%,transparent)_0%,color-mix(in_srgb,var(--scrim)_55%,transparent)_24%,transparent_50%)]" />
              <h3 className={`absolute inset-x-0 top-[24px] text-center leading-none font-semibold tracking-[0.04em] text-deep-foreground [font-variation-settings:'wdth'_125] ${big ? "text-[length:var(--text-card-title-lg)]" : "text-[length:var(--text-card-title)]"}`}>{item.title}</h3>
              <div className="absolute inset-x-0 bottom-0 grid grid-cols-[minmax(0,1fr)_auto] items-end justify-items-start gap-x-[16px] gap-y-[6px] px-[24px] pb-[24px]">
                <p className="col-start-1 mb-[4px] rounded-full bg-[color-mix(in_srgb,var(--deep-foreground)_20%,transparent)] px-[11px] py-[5px] text-[length:var(--text-chip)] leading-[1.2] text-deep-foreground">{item.tag}</p>
                <p className="col-start-1 text-[length:var(--text-card-body)] leading-[1.3] text-deep-foreground">{item.description}</p>
                <p className="col-start-1 text-[length:var(--text-card-meta)] text-[color-mix(in_srgb,var(--deep-foreground)_70%,transparent)]">{item.meta}</p>
                <a href={item.href ?? "#"} aria-label={item.linkText ?? `Explore ${item.title}`} className="col-start-2 row-span-3 row-start-1 grid size-[36px] place-items-center self-end rounded-full bg-[color-mix(in_srgb,var(--deep-foreground)_18%,transparent)] text-deep-foreground transition-colors duration-300 group-hover:bg-deep-foreground group-hover:text-deep">
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
