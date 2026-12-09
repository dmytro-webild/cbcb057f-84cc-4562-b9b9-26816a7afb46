import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href?: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterLimeWordmarkProps = {
  description?: string;
  primaryButton?: { text: string; href?: string };
  columns?: FooterColumn[];
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultColumns: FooterColumn[] = [
  {
    title: "Navigation",
    links: [
      { text: "Startseite", href: "/" },
      { text: "Natursteine", href: "/#services" },
      { text: "Großformatfliesen", href: "/#about" },
      { text: "Terrassenbeläge", href: "/#services" },
      { text: "Fliesen", href: "/#services" },
      { text: "Team & Karriere", href: "/team-karriere" },
      { text: "Kontakt", href: "/team-karriere" },
    ],
  },
  {
    title: "Kontakt",
    links: [
      { text: "Zeller Straße 43a, 87789 Woringen", href: "/team-karriere" },
      { text: "Telefon: 08331 9632757", href: "tel:+4983319632757" },
      { text: "Mobil: 0177 3290427", href: "tel:01773290427" },
      { text: "info@natursteine-knauer.de", href: "mailto:info@natursteine-knauer.de" },
      { text: "Bürozeiten: Mo–Do 8:30–12:30 Uhr", href: "/team-karriere" },
    ],
  },
  {
    title: "Rechtliches",
    links: [
      { text: "Impressum", href: "/impressum" },
      { text: "Datenschutz", href: "/datenschutz" },
    ],
  },
];

const FooterLimeWordmark = ({
  description = "Ihr Fachbetrieb für Natursteine, Großformatfliesen und Terrassenbeläge in Woringen im Unterallgäu. Professionelle Beratung und saubere Verlegung.",
  primaryButton = { text: "Jetzt anrufen", href: "tel:+4983319632757" },
  columns = defaultColumns,
  copyright = "© 2026 Knauer Natursteine und Fliesen",
  ariaLabel,
  className,
}: FooterLimeWordmarkProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -5% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section
      aria-label={ariaLabel ?? "Footer"}
      data-tone="deep"
      className={cn("relative flex flex-col bg-[#2E2A26] py-10 lg:py-12 text-[#F5F3EF]", className)}
    >
      <footer className="relative mx-auto flex w-[var(--container)] flex-col gap-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Spalte 1: Kurztext und Button "Jetzt anrufen" */}
          <motion.div {...rise(0)} className="flex flex-col items-start gap-4">
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-[#E8E2D9]">
              Über uns
            </p>
            {description && (
              <p className="text-[length:var(--text-small)] leading-relaxed text-[#F5F3EF]/90">
                {description}
              </p>
            )}
            {primaryButton && (
              <a
                href={primaryButton.href ?? "tel:+4983319632757"}
                className="btn-pair group inline-flex items-center gap-[2px] rounded-full mt-1"
              >
                <div className="btn-secondary">
                  <span className="btn-label">{primaryButton.text}</span>
                </div>
                <div className="btn-secondary size-[2.5rem] shrink-0 px-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
              </a>
            )}
          </motion.div>

          {/* Spalten 2-4: Navigation, Kontakt, Rechtliches */}
          {columns.map((column, index) => (
            <motion.div key={column.title} {...rise(0.08 * (index + 1))} className="flex flex-col gap-4">
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-[#E8E2D9]">
                {column.title}
              </p>
              <ul className="flex flex-col gap-2">
                {column.links.map((link) => {
                  const isInternal = link.href?.startsWith("/") && !link.href?.startsWith("/#");
                  return (
                    <li key={link.text}>
                      {isInternal ? (
                        <Link
                          to={link.href!}
                          className="text-[length:var(--text-small)] leading-normal text-[#F5F3EF]/90 transition-colors hover:text-[#7A5C43]"
                        >
                          {link.text}
                        </Link>
                      ) : (
                        <a
                          href={link.href ?? "#"}
                          className="text-[length:var(--text-small)] leading-normal text-[#F5F3EF]/90 transition-colors hover:text-[#7A5C43]"
                        >
                          {link.text}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom copyright line */}
        <motion.div
          {...rise(0.3)}
          className="border-t border-[#4A443E] pt-6 mt-2 text-center text-[length:var(--text-small)] text-[#E8E2D9]"
        >
          <p>{copyright}</p>
        </motion.div>
      </footer>
    </section>
  );
};

export default FooterLimeWordmark;
