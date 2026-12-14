type Link = { text: string; href: string };
type Column = { title: string; items: Link[] };

type FooterMarkColumnsBarProps = {
  brand?: string;
  columns?: Column[];
  legal?: string;
  credit?: string;
  className?: string;
};

export default function FooterMarkColumnsBar({
  brand = "SUBCO",
  columns = [
    { title: "Profils", items: ["Portefeuilles", "100 à 250 portes", "50 à 99 portes", "25 à 49 portes", "10 à 24 portes", "Gestionnaires"].map((text) => ({ text, href: "#fleet" })) },
    { title: "Subco", items: ["À propos", "Notre équipe", "Notre démarche", "Partenaires", "Stratégies"].map((text) => ({ text, href: "#support" })) },
    { title: "Contact", items: [{ text: "Québec, Canada", href: "#contact" }, { text: "Nous joindre", href: "#contact" }] },
  ],
  legal = "© SUBCO",
  credit = "Design by Webild",
  className = "",
}: FooterMarkColumnsBarProps) {
  return (
    <section aria-label="Footer" className={`relative z-[1] overflow-hidden bg-night px-[var(--gutter)] pt-[14vh] pb-7 text-deep-foreground ${className}`}>
      <footer>
        <div className="grid grid-cols-[repeat(3,minmax(0,220px))] gap-[4vw]">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
              <p className="mb-[10px] text-[length:var(--text-label)] tracking-[0.3em] text-soft uppercase">{column.title}</p>
              {column.items.map((item) => (
                <a key={item.text} href={item.href} className="text-[length:var(--text-note)] text-deep-foreground/85 transition-colors duration-300 [font-variation-settings:'wdth'_100] hover:text-deep-foreground">
                  {item.text}
                </a>
              ))}
            </nav>
          ))}
        </div>
        <p aria-hidden="true" className="mt-[16vh] mb-[4vh] text-[length:var(--text-wordmark)] leading-[0.8] font-[200] tracking-[0.06em] whitespace-nowrap text-deep-foreground/92 uppercase">
          {brand}
        </p>
        <div className="flex justify-between border-t border-deep-foreground/18 pt-[22px] text-[length:var(--text-label)] tracking-[0.3em] text-soft uppercase">
          <p>{legal}</p>
          <p>{credit}</p>
        </div>
      </footer>
    </section>
  );
}
