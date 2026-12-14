import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useInView } from "motion/react";
import SplitReveal, { EASE_OUT } from "@/components/kit/SplitReveal";
import BlurReveal from "@/components/kit/BlurReveal";
import { localMediaSrc } from "@/components/kit/mediaSrc";

gsap.registerPlugin(ScrollTrigger);

const media = "https://storage.googleapis.com/webild/default/templates/private-jets";

type Spec = { label: string; value: string };
type Zone = { number: string; note: string; title: string; description: string; imageSrc: string; imageAlt: string };

type FeaturesPlanWipeProps = {
  titleStart?: string;
  titleEnd?: string;
  subtitle?: string;
  brand?: string;
  model?: string;
  specBrand?: string;
  specModel?: string;
  description?: string;
  specs?: Spec[];
  cabinLabel?: string;
  cabin?: Spec[];
  asideTitle?: string;
  asideLabel?: string;
  asideDescription?: string;
  imageSrc?: string;
  imageAlt?: string;
  planSrc?: string;
  planAlt?: string;
  items?: Zone[];
  className?: string;
};

const defaultSpecs: Spec[] = [
  { label: "Range", value: "7,750 nm" },
  { label: "High-speed cruise", value: "Mach 0.90" },
  { label: "Passengers", value: "Up to 19" },
  { label: "Living areas", value: "Up to 5" },
  { label: "Max altitude", value: "51,000 ft" },
  { label: "Panoramic windows", value: "20" },
];

const defaultCabin: Spec[] = [
  { label: "Length", value: "56 ft 11 in" },
  { label: "Width", value: "8 ft 2 in" },
  { label: "Height", value: "6 ft 3 in" },
];

const defaultItems: Zone[] = [
  { number: "01", note: "Seats 4", title: "Club suite", description: "Four club seats face each other at the front of the cabin, the place to work, talk or watch the sky go by.", imageSrc: `${media}/zone-club.webp`, imageAlt: "Four ivory leather club seats facing each other by the oval windows" },
  { number: "02", note: "Seats 6", title: "Dining & conference", description: "A full dining table for six that sets for dinner at altitude or clears for a meeting over the Atlantic.", imageSrc: `${media}/zone-dining.webp`, imageAlt: "A walnut dining table set for six with white flowers and crystal" },
  { number: "03", note: "Seats 3 · sleeps 2", title: "Entertainment suite", description: "A long divan, a large screen and room to stretch out; it makes up into a bed for the night.", imageSrc: `${media}/zone-divan.webp`, imageAlt: "A long ivory leather divan with linen cushions in the entertainment suite" },
  { number: "04", note: "Sleeps 2", title: "Principal suite", description: "A private stateroom at the rear with a full bed and its own shower, so you land rested.", imageSrc: `${media}/zone-suite.webp`, imageAlt: "The principal stateroom with a made bed and a stone shower beyond" },
];

const herm = (t: number, a: number, b: number, ma: number, mb: number, h: number) => {
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * a + (t3 - 2 * t2 + t) * h * ma + (-2 * t3 + 3 * t2) * b + (t3 - t2) * h * mb;
};

function ZoneCard({ zone, side }: { zone: Zone; side: "left" | "right" }) {
  const copyRef = useRef<HTMLDivElement>(null);
  const show = useInView(copyRef, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <article className={`flex w-full flex-col gap-[22px] md:w-[min(460px,100%)] lg:w-[min(340px,22vw)] ${side === "right" ? "self-end lg:self-auto" : ""}`}>
      <figure data-slide={side} className="m-0 aspect-[4/3.4] w-full overflow-hidden rounded-[var(--radius-image)] shadow-[0_40px_80px_-40px_color-mix(in_srgb,var(--foreground)_35%,transparent)] md:aspect-[4/5]">
        <img src={localMediaSrc(zone.imageSrc)} alt={zone.imageAlt} loading="lazy" decoding="async" className="block size-full object-cover" />
      </figure>
      <div ref={copyRef} className="rounded-[18px] bg-[color-mix(in_srgb,var(--background)_88%,transparent)] p-[18px] lg:rounded-none lg:bg-transparent lg:p-0">
        <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3} show={show} className="h-px bg-border" />
        <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.4} show={show} className="flex justify-between pt-[14px] pb-[26px] text-[length:var(--text-label)] tracking-[0.3em] text-foreground uppercase">
          <p>{zone.number}</p>
          <p>{zone.note}</p>
        </BlurReveal>
        <BlurReveal as="h3" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.5} show={show} className="mb-[12px] text-[length:var(--text-body-lg)] leading-[1.5] font-normal tracking-[var(--lead-tracking)] text-foreground uppercase">
          {zone.title}
        </BlurReveal>
        <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.6} show={show} className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground [font-variation-settings:normal]">
          {zone.description}
        </BlurReveal>
      </div>
    </article>
  );
}

export default function FeaturesPlanWipe({
  titleStart = "Room to",
  titleEnd = "breathe",
  subtitle = "The most spacious cabin in business aviation",
  brand = "Altavento",
  model = "V700",
  specBrand,
  specModel,
  description = "Twenty panoramic oval windows, up to five living areas and a dedicated crew rest, carried at Mach 0.90 to the other side of the world.",
  specs = defaultSpecs,
  cabinLabel = "Cabin",
  cabin = defaultCabin,
  asideTitle = "Ultra-long-range aircraft",
  asideLabel = "Direct access to anywhere",
  asideDescription = "Club seating, a dining table for six, a full-length divan and a private stateroom with shower, laid out over the largest cabin Altavento has ever built.",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797195539239-2eol1nsu.png",
  imageAlt = "Building facade view",
  planSrc = "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797195539241-p0vm1x66.png",
  planAlt = "Apartment floor plan",
  items = defaultItems,
  className = "",
}: FeaturesPlanWipeProps) {
  const ref = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const planRef = useRef<HTMLImageElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const leftOn = useInView(leftRef, { once: true, margin: "0px 0px -10% 0px" });
  const rightOn = useInView(rightRef, { once: true, margin: "0px 0px -10% 0px" });

  useGSAP(
    () => {
      const sec = areaRef.current;
      const plane = planeRef.current;
      const photo = photoRef.current;
      const plan = planRef.current;
      if (!sec || !plane || !photo || !plan) return;
      const mm = gsap.matchMedia();
      mm.add({ reduce: "(prefers-reduced-motion: reduce)", motion: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
        const reduce = !!ctx.conditions?.reduce;
        const clamp01 = gsap.utils.clamp(0, 1);
        let A = 0;
        let B = 0;
        let edge = 0;
        let drift = 0;
        let travel = 1;
        let planeH = 1;
        let lastW = -1;
        const measure = () => {
          const vh = innerHeight;
          planeH = plane.offsetHeight;
          travel = sec.offsetHeight + vh;
          A = (vh * 1.55) / travel;
          B = 1 - (vh * 1.4) / travel;
          edge = (0.85 * travel) / (vh + planeH);
          drift = 0.06 / (B - A);
        };
        const g = (p: number) => (p < A ? herm(p / A, 0, 0.47, edge, drift, A) : p < B ? 0.47 + drift * (p - A) : herm((p - B) / (1 - B), 0.53, 1, drift, edge, 1 - B));
        const setY = gsap.quickSetter(plane, "y", "px");
        const setScale = gsap.quickSetter(plane, "scale");
        const place = (p: number) => {
          const vh = innerHeight;
          setY(vh - (vh + planeH) * g(p) - (vh - p * travel));
          setScale(reduce ? 1 : 1 + 2 * Math.pow(1 - clamp01(p / A), 2));
          const w = clamp01((p - A) / (0.22 * (B - A)));
          if (w === lastW) return;
          lastW = w;
          photo.style.setProperty("--wipe", `${140 - 150 * w}%`);
          plan.style.opacity = String(clamp01(w * 4));
        };
        const st = ScrollTrigger.create({
          trigger: sec,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => place(self.progress),
          onRefresh: (self) => {
            measure();
            place(self.progress);
          },
        });
        measure();
        place(st.progress);

        if (reduce) return;
        gsap.utils.toArray<HTMLElement>("[data-slide]", sec).forEach((fig) => {
          const from = fig.dataset.slide === "left" ? -1 : 1;
          const area = { trigger: fig, start: "top bottom", end: "center 55%", scrub: true };
          gsap.fromTo(fig, { xPercent: 70 * from, rotate: 4 * from, autoAlpha: 0 }, { xPercent: 0, rotate: 0, autoAlpha: 1, ease: "power2.out", scrollTrigger: area });
          const img = fig.querySelector("img");
          if (img) gsap.fromTo(img, { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { ...area, end: "bottom top" } });
        });
      });
    },
    { scope: ref },
  );

  const rows: Zone[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));

  return (
    <section ref={ref} aria-label={`${titleStart} ${titleEnd}`} className={`relative z-[1] bg-[linear-gradient(180deg,var(--sky-1)_0,var(--sky-2)_40vh,var(--sky-3)_130vh,var(--background)_230vh,var(--background)_100%)] text-foreground in-data-[gl=on]:bg-transparent in-data-[gl=on]:bg-none ${className}`}>
      <div ref={areaRef} className="relative overflow-hidden pb-[40vh]">
        <div ref={planeRef} className="absolute inset-x-0 top-0 mx-auto aspect-[3441/4032] w-[min(calc(86vh*3441/4032),80vw)] origin-top will-change-transform">
          <img ref={planRef} src={localMediaSrc(planSrc)} alt={planAlt} loading="lazy" decoding="async" className="absolute inset-0 block size-full opacity-0" />
          <img ref={photoRef} src={localMediaSrc(imageSrc)} alt={imageAlt} loading="lazy" decoding="async" className="absolute inset-0 block size-full [--wipe:140%] [mask-image:linear-gradient(180deg,black_calc(var(--wipe)_-_40%),transparent_var(--wipe))]" />
        </div>

        <div className="relative h-screen px-[var(--gutter)]">
          <div className="absolute inset-x-[var(--gutter)] top-[16vh] flex flex-col gap-[6px] md:top-[42vh] md:flex-row md:justify-between md:gap-0">
            <SplitReveal as="h2" text={titleStart} className="text-[length:var(--text-h1)] leading-none font-[200] tracking-[0.05em] whitespace-nowrap text-foreground uppercase" />
            <SplitReveal as="h2" text={titleEnd} className="self-end text-right text-[length:var(--text-h1)] leading-none font-[200] tracking-[0.05em] whitespace-nowrap text-foreground uppercase md:self-auto" />
          </div>
          <div className="absolute inset-x-[var(--gutter)] bottom-[6vh] flex flex-col items-stretch gap-[18px] rounded-[18px] bg-[color-mix(in_srgb,var(--background)_88%,transparent)] p-[18px] md:bottom-[7vh] md:w-[min(460px,calc(100%-2*var(--gutter)))] lg:w-auto lg:flex-row lg:items-end lg:justify-between lg:gap-0 lg:rounded-none lg:bg-transparent lg:p-0">
            <SplitReveal as="h3" mode="lines" text={subtitle} className="max-w-[18em] text-[length:var(--text-body-lg)] leading-[1.5] font-normal tracking-[var(--lead-tracking)] text-foreground uppercase" />
            <div className="w-full lg:w-[min(380px,30vw)]">
              <div className="h-px bg-border" />
              <div className="flex justify-between pt-[14px] pb-[26px] text-[length:var(--text-label)] tracking-[0.3em] text-foreground uppercase">
                <p>{brand}</p>
                <p>{model}</p>
              </div>
              <SplitReveal mode="lines" text={description} className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground [font-variation-settings:normal]" />
            </div>
          </div>
        </div>

        <div className="relative flex min-h-screen flex-col justify-center gap-[22px] px-[var(--gutter)] py-[8vh] lg:h-screen lg:flex-row lg:justify-between lg:gap-0">
          <div ref={leftRef} className="flex w-full flex-col rounded-[18px] bg-[color-mix(in_srgb,var(--background)_88%,transparent)] p-[18px] md:w-[min(460px,100%)] lg:w-[min(380px,28vw)] lg:rounded-none lg:bg-transparent lg:p-0">
            <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3} show={leftOn} className="h-px bg-border" />
            <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.4} show={leftOn} className="mt-[14px] mb-[18px] text-[length:var(--text-body-lg)] leading-[1.5] font-normal tracking-[var(--lead-tracking)] text-foreground uppercase">
              {specBrand || brand}
            </BlurReveal>
            <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.5} show={leftOn} className="mb-[18px] text-[length:var(--text-h1)] leading-none font-[200] tracking-[0.05em] text-foreground uppercase lg:mb-auto">
              {specModel || model}
            </BlurReveal>
            <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.6} show={leftOn}>
              <dl className="m-0 mb-[26px] grid grid-cols-2 gap-x-[20px] gap-y-[22px] pt-[18px] text-[length:var(--text-label)] tracking-[0.3em] uppercase">
                {specs.map((s) => (
                  <div key={s.label} className="flex flex-col gap-[6px]">
                    <dt className="text-muted-foreground">{s.label}</dt>
                    <dd className="m-0 text-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </BlurReveal>
            <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.7} show={leftOn} className="h-px bg-border" />
            <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.8} show={leftOn} className="pt-[18px] pb-[14px] text-[length:var(--text-label)] tracking-[0.3em] text-muted-foreground uppercase">
              {cabinLabel}
            </BlurReveal>
            <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.9} show={leftOn}>
              <dl className="m-0 grid grid-cols-3 gap-[14px] text-[length:var(--text-label)] tracking-[0.3em] uppercase">
                {cabin.map((s) => (
                  <div key={s.label} className="flex flex-col gap-[6px]">
                    <dt className="text-muted-foreground">{s.label}</dt>
                    <dd className="m-0 text-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </BlurReveal>
          </div>
          <div ref={rightRef} className="flex w-full flex-col self-end rounded-[18px] bg-[color-mix(in_srgb,var(--background)_88%,transparent)] p-[18px] md:w-[min(460px,100%)] lg:w-[min(380px,28vw)] lg:self-auto lg:rounded-none lg:bg-transparent lg:p-0">
            <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3} show={rightOn} className="h-px bg-border" />
            <BlurReveal as="h3" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.4} show={rightOn} className="mt-[14px] max-w-[18em] text-[length:var(--text-body-lg)] leading-[1.5] font-normal tracking-[var(--lead-tracking)] text-foreground uppercase">
              {asideTitle}
            </BlurReveal>
            <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.5} show={rightOn} className="mt-[18px] h-px bg-border lg:mt-[10vh]" />
            <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.6} show={rightOn} className="pt-[14px] pb-[22px] text-[length:var(--text-label)] tracking-[0.3em] text-foreground uppercase">
              {asideLabel}
            </BlurReveal>
            <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.7} show={rightOn} className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground [font-variation-settings:normal]">
              {asideDescription}
            </BlurReveal>
          </div>
        </div>

        <div className="relative px-[var(--gutter)]">
          {rows.map((row, r) => (
            <div key={r} className="flex flex-col items-stretch gap-[10vh] py-[5vh] lg:flex-row lg:items-start lg:justify-between lg:gap-0 lg:py-[10vh]">
              {row.map((zone, i) => (
                <ZoneCard key={zone.title} zone={zone} side={i === 0 ? "left" : "right"} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
