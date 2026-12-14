// Version cellulaire du carrousel des partenaires.
// Même contenu et même ambiance que la version desktop (lentille de verre en 3D),
// mais en simple HTML/CSS : les logos changent en fondu pendant qu'on défile.
// Aucun calcul 3D, donc rien ne roule en continu sur le téléphone.

import { localMediaSrc } from "@/components/kit/mediaSrc";
import type { LiquidGlassItem } from "@/content/partners";

type Props = {
  items: LiquidGlassItem[];
  index: number;
};

export default function PartnerSlidesLite({ items, index }: Props) {
  const total = items.length;
  const active = ((index % total) + total) % total;
  const current = items[active];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden text-[#0F1B2F]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[74%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#4d8dca]/45 shadow-[inset_0_0_60px_rgba(255,255,255,0.9),0_0_0_6px_rgba(255,255,255,0.35)]"
      />

      <div key={`cap-${active}`} aria-live="polite" className="partner-caption absolute left-1/2 top-[10%] z-10 w-full max-w-2xl -translate-x-1/2 px-6 text-center">
        <h3 className="text-[length:var(--text-h3)] font-[250] leading-none tracking-[0.05em] uppercase">{current.title}</h3>
        {current.subtitle && <p className="mt-2 text-[length:var(--text-body-lg)] tracking-[var(--lead-tracking)] text-[#0F1B2F]/75 uppercase">{current.subtitle}</p>}
      </div>

      <div className="relative h-[30svh] w-[78vw]">
        {items.map((item, i) => (
          <img
            key={item.image}
            src={localMediaSrc(item.image)}
            alt={item.alt ?? item.title}
            loading="lazy"
            decoding="async"
            draggable={false}
            className={`absolute inset-0 m-auto max-h-full max-w-full rounded-[var(--radius-card)] object-contain transition-[opacity,transform] duration-[600ms] ease-[var(--ease-out)] ${
              i === active ? "scale-100 opacity-100" : "scale-[0.94] opacity-0"
            }`}
          />
        ))}
      </div>

      <p className="absolute bottom-[7%] left-1/2 min-w-[5em] -translate-x-1/2 text-center font-mono text-[length:var(--text-body-lg)] font-medium tracking-[0.25em] tabular-nums uppercase">
        {`${String(active + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
      </p>
    </div>
  );
}
