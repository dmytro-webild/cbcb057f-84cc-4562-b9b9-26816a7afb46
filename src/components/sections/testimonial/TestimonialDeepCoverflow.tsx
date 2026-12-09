import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Testimonial = {
  quote: string;
  author: string;
};

type TestimonialDeepCoverflowProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

const defaultTestimonials: Testimonial[] = [
  {
    quote:
      "Sehr kompetente und freundliche Beratung! Gute Kommunikation und die Mitarbeiter haben das Eingangspodest äußerst sauber und schnell verlegt. Dabei waren sie noch super freundlich und zuvorkommend! Nur zu empfehlen!",
    author: "Armin U., Google, 2026",
  },
  {
    quote:
      "Freundlich, unkompliziert, kompetente Beratung und sehr genaue, saubere Arbeit. Wir sind mit unserem Eingangspodest sehr zufrieden. Das Preis-Leistungs-Verhältnis stimmt.",
    author: "Bettina F., Google, 2026",
  },
  {
    quote:
      "Perfekte Beratung und tolle Umsetzung, kann ich nur empfehlen",
    author: "Silvio S., Google, 2025",
  },
];

const StarIcon = () => (
  <svg className="size-5 fill-[#C9A27E] text-[#C9A27E]" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const TestimonialDeepCoverflow = ({
  label,
  title = "4,6 von 5 Sternen bei Google",
  description = "Wir danken unseren Kunden im Unterallgäu für das Vertrauen.",
  items = defaultTestimonials,
  ariaLabel,
  className,
}: TestimonialDeepCoverflowProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();

  return (
    <section
      data-tone="deep"
      aria-label={ariaLabel ?? title ?? "Kundenstimmen"}
      className={cn("relative overflow-x-clip bg-[#2E2A26] py-[var(--section-space)] text-[#F5F3EF]", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] text-center">
        <div className="flex w-full min-w-0 flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)]">
          {label && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.fast }}
              className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-[#7A5C43]"
            >
              {label}
            </motion.p>
          )}
          {title && (
            <MaskedLineReveal
              tag="h2"
              text={title}
              stagger={0.06}
              duration={kit.base}
              ease={kit.ease}
              className="mx-auto max-w-[20em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-[#F5F3EF] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            />
          )}
        </div>
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: "1rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="mx-auto max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-[#E8E2D9]"
          >
            {description}
          </motion.p>
        )}

        <div className="mt-[clamp(1.5rem,3vw,2.5rem)] grid w-full grid-cols-1 gap-6 text-left md:grid-cols-3 md:gap-8">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-[var(--radius-card)] bg-[#3A3530] p-6 md:p-8 text-[#F5F3EF]"
            >
              <div>
                <div className="mb-4 flex items-center gap-1 text-[#C9A27E]">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="text-[length:var(--text-body)] leading-relaxed text-[#F5F3EF]">
                  “{item.quote}”
                </p>
              </div>
              <p className="mt-6 text-[length:var(--text-small)] font-medium text-[#E8E2D9]">
                – {item.author}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, delay: 0.3 }}
          className="mt-[clamp(1.5rem,3vw,2.5rem)] flex justify-center"
        >
          <a
            href="https://search.google.com/local/writereview?placeid=ChIJ__8vJJGMm0cRbmctb30RQgA"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pair group inline-flex items-center gap-[2px] rounded-full"
          >
            <div className="btn-primary">
              <p className="btn-label">Bewerten Sie uns bei Google</p>
            </div>
            <div className="btn-primary size-[2.5rem] shrink-0 px-0">
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[0.875rem] group-hover:rotate-45 group-focus-visible:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
              </svg>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialDeepCoverflow;
