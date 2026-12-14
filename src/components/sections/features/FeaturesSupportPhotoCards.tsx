import { useRef } from "react";
import { useInView } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SplitReveal, { EASE_OUT } from "@/components/kit/SplitReveal";
import { localMediaSrc } from "@/components/kit/mediaSrc";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
CustomEase.create("Out", "0.25,1,0.5,1");

type Item = { tag: string; title: string; description: string; imageSrc: string; imageAlt: string; focus?: string };

type FeaturesSupportPhotoCardsProps = {
  label?: string;
  note?: string;
  title?: string;
  description?: string;
  items?: Item[];
  className?: string;
};

const MEDIA = "https://storage.googleapis.com/webild/default/templates/private-jets";

export default function FeaturesSupportPhotoCards({
  label = "Notre équipe",
  note = "Une division de Maplestone",
  title = "Derrière chaque Relation",
  description = "Une équipe serrée, un seul interlocuteur. Vous parlez directement aux gens qui analysent votre immeuble, bâtissent votre stratégie et suivent les résultats.",
  items = [
    { tag: "[RÔLE]", title: "Marc-André Pilon", description: "Direction et stratégie", imageSrc: `${MEDIA}/support-1.webp`, imageAlt: "Marc-André Pilon - Direction et stratégie", focus: "50% 40%" },
    { tag: "[RÔLE]", title: "Jacob Fradette", description: "Relations avec les partenaires", imageSrc: `${MEDIA}/support-2.webp`, imageAlt: "Jacob Fradette - Relations avec les partenaires", focus: "72% 50%" },
    { tag: "[RÔLE]", title: "Jean-Sebastien Bergeron", description: "Financement et points SCHL", imageSrc: `${MEDIA}/support-3.webp`, imageAlt: "Jean-Sebastien Bergeron - Financement et points SCHL", focus: "45% 50%" },
    { tag: "[RÔLE]", title: "Benjamin Bourdeau", description: "Direction", imageSrc: `${MEDIA}/support-4.webp`, imageAlt: "Benjamin Bourdeau - Direction", focus: "50% 60%" },
  ],
  className = "",
}: FeaturesSupportPhotoCardsProps) {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const rule = useRef<HTMLDivElement>(null);
  const ruleIn = useInView(rule, { once: true, margin: "0px 0px -10% 0px" });

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cards = gsap.utils.toArray<HTMLElement>("article", grid.current);
      gsap.set(cards, { y: 70, autoAlpha: 0 });
      ScrollTrigger.batch(cards, {
        start: "top 92%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.12, ease: "Out", overwrite: true }),
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label={title} className={`relative bg-background py-[var(--section-space)] text-foreground in-data-[gl=on]:bg-transparent ${className}`}>
      <div className="px-[var(--gutter)]">
        <div ref={rule} className="flex justify-between border-b border-border pb-5">
          <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3} show={ruleIn} className="text-[length:var(--text-label)] tracking-[0.3em] text-foreground uppercase">
            {label}
          </BlurReveal>
          <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.4} show={ruleIn} className="text-[length:var(--text-label)] tracking-[0.3em] text-muted-foreground uppercase">
            {note}
          </BlurReveal>
        </div>
        <div className="mt-7 mb-[clamp(32px,4vw,56px)] flex flex-col items-start gap-[4vw] lg:flex-row lg:items-end lg:justify-between">
          <SplitReveal
            text={title}
            mode="chars"
            as="h2"
            className="text-[length:var(--text-h2)] leading-[1.02] font-[250] tracking-[0.04em] text-foreground uppercase [text-shadow:0_0_0.5em_color-mix(in_srgb,var(--halo)_20%,transparent),0_0.03em_0.1em_color-mix(in_srgb,var(--halo)_16%,transparent)]"
          />
          <SplitReveal
            text={description}
            mode="lines"
            className="max-w-[360px] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground [font-variation-settings:normal]"
          />
        </div>
        <div ref={grid} className="grid grid-cols-2 gap-[10px] md:gap-[var(--gap)] lg:grid-cols-4">
          {items.map((item) => (
            <article key={item.title} className="kit-card group aspect-[3/4] [font-variation-settings:'wdth'_82]">
              <img
                src={localMediaSrc(item.imageSrc)}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: item.focus ?? "50% 50%" }}
                className="absolute inset-0 size-full object-cover transition-[scale] duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,black_42%,transparent)_0%,transparent_26%),linear-gradient(0deg,color-mix(in_srgb,var(--scrim)_92%,transparent)_0%,color-mix(in_srgb,var(--scrim)_55%,transparent)_24%,transparent_50%)]"
              />
              <div className="absolute inset-x-0 bottom-0 grid justify-items-start gap-y-[6px] pr-10 pb-6 pl-6 leading-[normal]">
                <p className="mb-1 rounded-full bg-deep-foreground/20 px-[11px] py-[5px] text-[length:var(--text-chip)] leading-[1.2] text-deep-foreground">{item.tag}</p>
                <h3 className="text-[length:var(--text-support)] font-semibold tracking-[0.02em] text-deep-foreground [font-variation-settings:'wdth'_125]">{item.title}</h3>
                <p className="text-[length:var(--text-card-meta)] text-deep-foreground/70">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
