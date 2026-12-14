import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SplitReveal, { EASE_OUT } from "@/components/kit/SplitReveal";
import { introSignal } from "@/components/kit/introSignal";
import { localMediaSrc } from "@/components/kit/mediaSrc";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
const IN_OUT = CustomEase.create("aviation-in-out", "0.76,0,0.24,1");

const IMG_RATIO = 1.7917;
const WIN = { x: 0.3112, y: 0.1953, cx: 0.4997, cy: 0.4049, w: 0.377, h: 0.4193 };
const pct = (n: number) => `${+(n * 100).toFixed(2)}%`;
const FRAME_W = `max(100vw, 100vh * ${IMG_RATIO})`;

const frameGeometry = () => {
  const vw = innerWidth;
  const vh = innerHeight;
  const fw = Math.max(vw, vh * IMG_RATIO);
  const fh = fw / IMG_RATIO;
  const winY = vh / 2 + (WIN.cy - 0.5) * fh;
  const zoom = Math.hypot(vw / (WIN.w * fw), vh / (WIN.h * fh)) * 1.1;
  return { vh, winY, zoom };
};

type HeroCabinWindowProps = {
  title?: string;
  titleEnd?: string;
  subtitle?: string;
  description?: string;
  scrollLabel?: string;
  scrollNote?: string;
  imageSrc?: string;
  imageAlt?: string;
  shadeSrc?: string;
  className?: string;
};

export default function HeroCabinWindow({
  title = "Further, faster",
  titleEnd = "Quietly extraordinary",
  subtitle = "Your cabin, at altitude",
  description = "Every flight is shaped around your time, your comfort and the people you travel with, so the only thing left to think about is where you land.",
  scrollLabel = "Scroll down",
  scrollNote = "To start the journey",
  imageSrc = "https://img.b2bpic.net/free-photo/green-building-with-lush-vertical-garden_23-2151990799.jpg",
  imageAlt = "Green building with lush vertical garden",
  shadeSrc = "https://storage.googleapis.com/webild/default/templates/private-jets/shade.webp",
  className = "",
}: HeroCabinWindowProps) {
  const rootRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const cabinRef = useRef<HTMLImageElement>(null);
  const shadeImgRef = useRef<HTMLImageElement>(null);
  const [shown, setShown] = useState(false);
  const subLines = subtitle.split(/(?<=,)\s+/);

  useEffect(() => {
    let alive = true;
    const imgs = [cabinRef.current, shadeImgRef.current, ...document.querySelectorAll<HTMLImageElement>("[data-sky] img, [data-flight] img")].filter((img): img is HTMLImageElement => !!img);
    imgs.forEach((img) => {
      if (img.loading === "lazy") img.loading = "eager";
    });
    Promise.all(imgs.map((img) => img.decode().catch(() => {})))
      .then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
      .then(() => alive && introSignal.markReady());
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const tweens: gsap.core.Tween[] = [];
    const open = () => {
      setShown(true);
      const shade = shadeRef.current;
      const shadow = shadowRef.current;
      if (!shade || !shadow) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(shade, { yPercent: -100 });
        gsap.set(shadow, { opacity: 0 });
        return;
      }
      tweens.push(gsap.fromTo(shade, { yPercent: 0 }, { yPercent: -100, duration: 1.4, delay: 0.4, ease: IN_OUT }));
      tweens.push(gsap.fromTo(shadow, { opacity: 1 }, { opacity: 0, duration: 1.2, delay: 0.8, ease: IN_OUT }));
    };
    let stop = () => {};
    if (introSignal.isClaimed()) stop = introSignal.onReveal(open);
    else open();
    return () => {
      stop();
      tweens.forEach((t) => t.kill());
    };
  }, []);

  useGSAP(
    () => {
      const area = areaRef.current;
      const frame = frameRef.current;
      const copy = copyRef.current;
      const overlay = overlayRef.current;
      if (!area || !frame || !copy || !overlay) return;
      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 880px)", reduce: "(prefers-reduced-motion: reduce)", motion: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean };
        if (reduce) return;
        const tl = gsap.timeline({ scrollTrigger: { trigger: area, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
        tl.fromTo(
          frame,
          { scale: 1, y: 0 },
          { scale: () => frameGeometry().zoom, y: () => frameGeometry().vh / 2 - frameGeometry().winY, xPercent: -2, ease: "none", duration: 1 },
          0,
        )
          .fromTo(copy, { scale: 1 }, { scale: 8, ease: "none", duration: 1 }, 0)
          .fromTo(copy, { autoAlpha: 0.999 }, { autoAlpha: 0, ease: "none", duration: 0.32 }, 0.04)
          .fromTo(overlay, { opacity: 1 }, { opacity: 0, ease: "none", duration: 0.6 }, 0);
        if (desktop) {
          tl.fromTo(copy.querySelectorAll("[data-half='left']"), { x: "0vw" }, { x: "-50vw", ease: "none", duration: 1 }, 0).fromTo(
            copy.querySelectorAll("[data-half='right']"),
            { x: "0vw" },
            { x: "50vw", ease: "none", duration: 1 },
            0,
          );
        }
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} aria-label="Hero" data-intro-scene className={`relative z-[1] overflow-clip ${className}`}>
      <div ref={areaRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-[100vh]">
          <div ref={copyRef} className="relative z-[1] h-[100vh] px-[var(--gutter-tight)] will-change-transform">
            <div className="pt-[15.5vh]">
              <div data-half="left" className="will-change-transform">
                <SplitReveal text={title} mode="chars" as="h1" className="w-min text-[length:var(--text-display)] font-[250] leading-[1.02] tracking-[0.04em] uppercase [text-shadow:0_0_0.5em_color-mix(in_srgb,var(--halo)_20%,transparent),0_0.03em_0.1em_color-mix(in_srgb,var(--halo)_16%,transparent)]" blur={36} delay={0.7} show={shown} />
              </div>
            </div>
            <div className="absolute inset-x-[var(--gutter-tight)] bottom-0 flex flex-col gap-[2rem] pb-[calc(7vh+4.5rem)] lg:pb-[7vh]">
            <div data-half="right" className="self-end will-change-transform">
              <SplitReveal text={titleEnd} mode="chars" as="h2" className="w-min text-right text-[length:var(--text-display)] font-[250] leading-[1.02] tracking-[0.04em] uppercase [text-shadow:0_0_0.5em_color-mix(in_srgb,var(--halo)_20%,transparent),0_0.03em_0.1em_color-mix(in_srgb,var(--halo)_16%,transparent)]" blur={36} delay={0.7} show={shown} />
            </div>
            <div className="flex items-end justify-between lg:min-h-[calc(17vh-2rem)]">
              <div data-half="left" className="w-full will-change-transform md:w-[60vw] lg:w-[min(260px,24vw)]">
                <h2 className="text-[length:var(--text-body-lg)] leading-[1.5] tracking-[var(--lead-tracking)] uppercase">
                  {subLines.map((line, i) => (
                    <SplitReveal key={i} text={line} mode="lines" blur={36} delay={0.7 + i * 0.1} show={shown} />
                  ))}
                </h2>
                <div className="py-[22px]">
                  <BlurReveal y={0} blurAmount={36} duration={1} ease={EASE_OUT} delay={0.7} show={shown}>
                    <div className="h-px bg-deep-foreground/40" />
                  </BlurReveal>
                </div>
                <SplitReveal text={description} mode="lines" className="text-[length:var(--text-body)] leading-[1.6] text-soft [font-variation-settings:normal]" blur={36} delay={0.7} show={shown} />
              </div>
              <div data-half="right" className="hidden w-[min(470px,36vw)] will-change-transform lg:block">
                <BlurReveal y={0} blurAmount={36} duration={1} ease={EASE_OUT} delay={0.7} show={shown}>
                  <div className="h-px bg-deep-foreground/40" />
                </BlurReveal>
                <BlurReveal y={0} blurAmount={36} duration={1} ease={EASE_OUT} delay={0.8} show={shown} className="flex justify-between pt-[22px] text-soft">
                  <div className="flex items-center gap-2">
                    <div aria-hidden="true" className="relative h-[14px] w-[9px] rounded-[6px] border border-current">
                      <div className="aviation-wheel absolute top-[3px] left-1/2 h-[3px] w-px -translate-x-1/2 bg-current" />
                    </div>
                    <p className="text-[length:var(--text-label)] tracking-[0.3em] uppercase">{scrollLabel}</p>
                  </div>
                  <p className="text-[length:var(--text-label)] tracking-[0.3em] uppercase">{scrollNote}</p>
                </BlurReveal>
              </div>
            </div>
            </div>
          </div>

          <div className="absolute inset-0 z-0 overflow-hidden">
            <div
              ref={frameRef}
              style={{
                left: `calc((100vw - ${FRAME_W}) / 2)`,
                top: `calc((100vh - ${FRAME_W} / ${IMG_RATIO}) / 2)`,
                width: FRAME_W,
                aspectRatio: `${IMG_RATIO}`,
                transformOrigin: `${pct(WIN.cx)} ${pct(WIN.cy)}`,
              }}
              className="absolute will-change-transform"
            >
              <div style={{ left: pct(WIN.x), top: pct(WIN.y), width: pct(WIN.w), height: pct(WIN.h) }} className="absolute z-[1]">
                <div ref={shadeRef} className="absolute inset-0 z-0 origin-bottom bg-[var(--shade)]">
                  <img ref={shadeImgRef} src={localMediaSrc(shadeSrc)} alt="" loading="eager" decoding="async" className="absolute top-[-8%] left-0 block h-[104%] w-full object-fill" />
                </div>
              </div>
              <div className="absolute inset-0 z-[2] h-full w-full">
                <img ref={cabinRef} src={localMediaSrc(imageSrc)} alt={imageAlt} loading="eager" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full" />
              </div>
              <div
                ref={shadowRef}
                style={{
                  backgroundImage: `radial-gradient(calc(${pct(WIN.w)} * 0.42) calc(${pct(WIN.h)} * 0.16) at ${pct(WIN.cx)} calc(${pct(WIN.y)} + 1%), color-mix(in srgb, color-mix(in srgb, var(--halo) 70%, black) 28%, transparent), transparent 100%)`,
                }}
                className="pointer-events-none absolute inset-0 z-[3]"
              />
            </div>
            <div ref={overlayRef} style={{ backgroundImage: "radial-gradient(circle, transparent 25%, color-mix(in srgb, black 40%, transparent))" }} className="pointer-events-none absolute inset-0 z-[5]" />
          </div>

          <div
            data-logo-anchor
            aria-hidden="true"
            style={{ top: `calc(50vh + ${(WIN.cy - 0.5).toFixed(4)} * max(100vw / ${IMG_RATIO}, 100vh))` }}
            className="absolute left-1/2 h-0 w-0"
          />
        </div>
      </div>
    </section>
  );
}
