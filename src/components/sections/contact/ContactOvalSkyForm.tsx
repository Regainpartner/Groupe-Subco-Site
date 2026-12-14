import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SplitReveal, { EASE_OUT } from "@/components/kit/SplitReveal";
import { localMediaSrc } from "@/components/kit/mediaSrc";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ContactOvalSkyFormProps = {
  label?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  skySrc?: string;
  cloudsSrc?: string;
  nameLabel?: string;
  emailLabel?: string;
  fromLabel?: string;
  toLabel?: string;
  errorText?: string;
  sendingText?: string;
  sentText?: string;
  sentButtonText?: string;
  failText?: string;
  className?: string;
};

const MEDIA = "https://storage.googleapis.com/webild/default/templates/private-jets";
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function ContactOvalSkyForm({
  label = "Nous joindre",
  title = "Parlons de votre immeuble",
  description = "Parlez-nous un peu de votre immeuble. Un membre de notre équipe vous rappelle personnellement, en toute confidentialité.",
  buttonText = "Envoyer ma demande",
  skySrc = `${MEDIA}/sky.jpg`,
  cloudsSrc = `${MEDIA}/clouds.webp`,
  nameLabel = "Nom complet",
  emailLabel = "Courriel",
  fromLabel = "Téléphone",
  toLabel = "Nombre de portes",
  errorText = "Veuillez indiquer votre nom et un courriel valide.",
  sendingText = "Envoi en cours…",
  sentText = "Merci, {name}. Nous communiquerons avec vous sous peu.",
  sentButtonText = "Demande envoyée",
  failText = "Oups, l'envoi n'a pas fonctionné. Réessayez dans un instant.",
  className = "",
}: ContactOvalSkyFormProps) {
  const root = useRef<HTMLElement>(null);
  const oval = useRef<HTMLDivElement>(null);
  const id = useId();
  const [status, setStatus] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  useGSAP(
    () => {
      const el = oval.current;
      const sky = el?.querySelector("img");
      if (!el || !sky) return;
      ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", toggleClass: "is-on" });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const area = { trigger: el, start: "top bottom", end: "center center", scrub: true };
      gsap.fromTo(el, { scale: 0.86 }, { scale: 1, ease: "none", scrollTrigger: area });
      gsap.fromTo(sky, { scale: 1.3, yPercent: 6 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: area });
    },
    { scope: root },
  );

  // Avant (version Webild) : le formulaire affichait « Merci » sans rien envoyer.
  // Maintenant : la demande part vraiment vers /api/contact (fonction Cloudflare
  // dans functions/api/contact.ts), qui la transfère à ton webhook.
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state !== "idle") return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (!name || !EMAIL.test(email)) {
      setStatus(errorText);
      return;
    }
    setState("sending");
    setStatus(sendingText);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          nom: name,
          courriel: email,
          telephone: String(data.get("phone") ?? ""),
          portes: String(data.get("doors") ?? ""),
          site_web: String(data.get("site_web") ?? ""),
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !body.ok) throw new Error(`HTTP ${res.status}`);
      if (!alive.current) return;
      setStatus(sentText.replace("{name}", name.split(" ")[0]));
      setState("sent");
    } catch {
      if (!alive.current) return;
      setStatus(failText);
      setState("idle");
    }
  };

  const field = (name: string, text: string, type = "text", autoComplete?: string, required = false) => (
    <div>
      <label htmlFor={`${id}-${name}`} className="sr-only">
        {text}
      </label>
      <input
        id={`${id}-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={text}
        required={required}
        className="w-full border-0 border-b border-input bg-transparent pt-[6px] pb-[14px] text-[length:var(--text-input)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground"
      />
    </div>
  );

  return (
    <section ref={root} aria-label={title} className={`relative bg-background py-[var(--section-space)] text-foreground in-data-[gl=on]:bg-transparent ${className}`}>
      <div className="mx-[var(--gutter)] grid min-h-[46vw] grid-cols-1 gap-10 overflow-hidden rounded-[var(--radius-panel)] border border-border bg-card lg:grid-cols-2 lg:gap-0">
        <div className="flex flex-col p-[clamp(32px,4.44vw,64px)]">
          <div className="mb-[26px] block w-max border-b border-border pb-[14px] text-foreground">
            <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3} className="text-[length:var(--text-label)] tracking-[0.3em] uppercase">
              {label}
            </BlurReveal>
          </div>
          <SplitReveal
            text={title}
            mode="chars"
            as="h2"
            className="text-[length:var(--text-h2)] leading-[1.02] font-[250] tracking-[0.04em] text-foreground uppercase [text-shadow:0_0_0.5em_color-mix(in_srgb,var(--halo)_20%,transparent),0_0.03em_0.1em_color-mix(in_srgb,var(--halo)_16%,transparent)]"
          />
          <SplitReveal
            text={description}
            mode="lines"
            className="mt-[22px] max-w-[26rem] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground [font-variation-settings:normal]"
          />
          <form noValidate onSubmit={submit} className="mt-auto flex flex-col gap-[18px] pt-10">
            {field("name", nameLabel, "text", "name", true)}
            {field("email", emailLabel, "email", "email", true)}
            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              {field("phone", fromLabel, "tel", "tel")}
              {field("doors", toLabel, "text", "off")}
            </div>
            {/* Piège à robots : invisible pour les humains, les robots le remplissent. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor={`${id}-site_web`}>Ne pas remplir</label>
              <input id={`${id}-site_web`} name="site_web" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <button type="submit" disabled={state !== "idle"} className="btn-secondary mt-[10px] self-start">
              {state === "sent" ? sentButtonText : buttonText}
            </button>
            <p role="status" aria-live="polite" className="min-h-[1.4em] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground [font-variation-settings:normal]">
              {status}
            </p>
          </form>
        </div>
        <div className="grid place-items-center border-t border-border bg-[linear-gradient(180deg,var(--secondary),var(--muted))] p-[clamp(32px,4.44vw,64px)] lg:border-t-0 lg:border-l">
          <div
            ref={oval}
            aria-hidden="true"
            className="group/oval relative isolate aspect-[0.66] h-[min(90vw,520px)] overflow-hidden rounded-[50%] shadow-[0_0_0_clamp(10px,1.1vw,16px)_var(--card),0_0_0_calc(clamp(10px,1.1vw,16px)+1px)_color-mix(in_srgb,var(--foreground)_8%,transparent),0_40px_80px_-30px_color-mix(in_srgb,var(--foreground)_35%,transparent)] after:absolute after:inset-0 after:rounded-[inherit] after:bg-[radial-gradient(120%_90%_at_30%_12%,color-mix(in_srgb,var(--card)_22%,transparent),transparent_55%)] after:shadow-[inset_0_0_40px_color-mix(in_srgb,var(--foreground)_18%,transparent)] after:content-[''] lg:h-[min(38vw,36rem)]"
          >
            <img src={localMediaSrc(skySrc)} alt="" loading="lazy" decoding="async" className="absolute -inset-[10%] h-[120%] w-[120%] max-w-none object-cover object-[50%_35%]" />
            <div className="aviation-drift absolute bottom-[4%] left-0 flex h-[46%] w-max will-change-transform [--run:38s] [animation-play-state:paused] group-[.is-on]/oval:[animation-play-state:running]">
              <img src={localMediaSrc(cloudsSrc)} alt="" loading="lazy" decoding="async" className="block h-full w-auto max-w-none opacity-90" />
              <img src={localMediaSrc(cloudsSrc)} alt="" loading="lazy" decoding="async" className="block h-full w-auto max-w-none opacity-90" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
