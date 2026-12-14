import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useInView } from "motion/react";
import SplitReveal, { EASE_OUT } from "@/components/kit/SplitReveal";
import BlurReveal from "@/components/kit/BlurReveal";
import { localMediaSrc } from "@/components/kit/mediaSrc";

gsap.registerPlugin(ScrollTrigger);

const media = "https://storage.googleapis.com/webild/default/templates/private-jets";

type Stat = { label: string; value: string };

type StatementVideoDepthStatsProps = {
  label?: string;
  title?: string;
  description?: string;
  stats?: Stat[];
  videoSrc?: string;
  hevcSrc?: string;
  posterSrc?: string;
  className?: string;
};

const defaultStats: Stat[] = [
  { label: "Aircraft in the family", value: "06" },
  { label: "High-speed cruise", value: "Mach 0.90" },
  { label: "Passengers, V700", value: "Up to 19" },
];

export default function StatementVideoDepthStats({
  label = "Global reach",
  title = "8,200 nm",
  description = "One side of the world to the other, nonstop.",
  stats = defaultStats,
  videoSrc = `${media}/reach.mp4`,
  hevcSrc = `${media}/reach-hevc.mp4`,
  posterSrc = `${media}/reach-poster.jpg`,
  className = "",
}: StatementVideoDepthStatsProps) {
  const ref = useRef<HTMLElement>(null);
  const picRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDListElement>(null);
  const labelOn = useInView(labelRef, { once: true, margin: "0px 0px -10% 0px" });
  const statsOn = useInView(statsRef, { once: true, margin: "0px 0px -10% 0px" });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(picRef.current, { yPercent: -12 }, { yPercent: 12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref },
  );

  useEffect(() => {
    const sec = ref.current;
    const video = videoRef.current;
    if (!sec || !video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;
    const timers = new Set<number>();
    const play = () => {
      if (onScreen && video.paused) video.play().catch(() => {});
    };
    const nudge = () => {
      const t = window.setTimeout(() => {
        timers.delete(t);
        play();
      }, 250);
      timers.add(t);
    };
    const onVisible = () => {
      if (!document.hidden) play();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        if (onScreen) play();
        else video.pause();
      },
      { rootMargin: "20% 0px" },
    );
    io.observe(sec);
    const events = ["pause", "stalled", "waiting", "suspend"] as const;
    events.forEach((ev) => video.addEventListener(ev, nudge));
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      io.disconnect();
      events.forEach((ev) => video.removeEventListener(ev, nudge));
      document.removeEventListener("visibilitychange", onVisible);
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <section ref={ref} aria-label={title} className={`relative z-[1] flex min-h-[86svh] items-end overflow-hidden bg-night text-deep-foreground md:h-[86svh] md:min-h-[560px] ${className}`}>
      <div ref={picRef} className="absolute inset-x-0 top-[-15%] h-[130%] will-change-transform">
        <video ref={videoRef} muted loop playsInline preload="metadata" poster={localMediaSrc(posterSrc)} aria-hidden="true" className="block size-full object-cover">
          {hevcSrc ? <source src={localMediaSrc(hevcSrc)} type='video/mp4; codecs="hvc1"' /> : null}
          <source src={localMediaSrc(videoSrc)} type="video/mp4" />
        </video>
      </div>
      <div aria-hidden="true" className="absolute inset-0 [background:linear-gradient(90deg,color-mix(in_srgb,var(--range-scrim)_45%,transparent),transparent_60%),linear-gradient(0deg,color-mix(in_srgb,var(--range-scrim)_70%,transparent),transparent_55%)]" />
      <div className="relative flex w-full flex-col gap-[20px] px-[var(--gutter)] pt-[36vh] pb-[var(--section-space)] md:pt-0">
        <div ref={labelRef}>
          <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3} show={labelOn} className="text-[length:var(--text-label)] tracking-[0.3em] uppercase">
            {label}
          </BlurReveal>
        </div>
        <SplitReveal as="h2" text={title} className="text-[length:var(--text-h1)] leading-none font-[200] tracking-[0.05em] uppercase" />
        <SplitReveal mode="lines" text={description} className="max-w-[30em] text-[length:var(--text-body-lg)] leading-[1.5] font-normal tracking-[var(--lead-tracking)] uppercase" />
        <dl ref={statsRef} className="m-0 mt-[3vh] grid grid-cols-1 gap-[14px] border-t border-hairline pt-[22px] lg:grid-cols-3 lg:gap-[3vw]">
          {stats.map((s, i) => (
            <BlurReveal key={s.label} y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3 + i * 0.1} show={statsOn} className="flex flex-col gap-[10px]">
              <dt className="text-[length:var(--text-label)] tracking-[0.3em] text-soft uppercase">{s.label}</dt>
              <dd className="m-0 text-[length:var(--text-body-lg)] leading-[1.5] font-normal tracking-[var(--lead-tracking)] uppercase">{s.value}</dd>
            </BlurReveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
