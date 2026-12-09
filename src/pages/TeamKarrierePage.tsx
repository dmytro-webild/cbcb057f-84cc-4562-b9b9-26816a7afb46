import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

export default function TeamKarrierePage() {
  const form = useSiteForm();
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();

  return (
    <div className="min-h-[70vh] bg-[#F5F3EF] text-[#2E2A26]">
      {/* Header / Banner Section */}
      <section className="border-b border-[#CFC6BA]/40 bg-[#F5F3EF] pt-24 pb-12 lg:pt-32 lg:pb-16">
        <div className="mx-auto flex w-[var(--container)] flex-col items-start gap-6">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: kit.base, ease: kit.ease }}
          >
            <HydraArrowPill text="Zurück zur Startseite" href="/" tone="deep" />
          </motion.div>

          <div className="flex flex-col gap-2">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: kit.fast, delay: 0.1 }}
              className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-[#7A5C43]"
            >
              Knauer Natursteine & Fliesen
            </motion.p>
            <MaskedLineReveal
              tag="h1"
              text="Team & Karriere"
              immediate
              stagger={0.08}
              duration={1.0}
              className="text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-[#2E2A26]"
            />
          </div>
        </div>
      </section>

      {/* 1. Abschnitt "Unser Team" */}
      <section aria-label="Unser Team" className="bg-[#E8E2D9] py-[var(--section-space)] text-[#2E2A26]">
        <div className="mx-auto flex w-[var(--container)] flex-col gap-8 lg:gap-12">
          <div className="flex flex-col items-start gap-[clamp(0.75rem,1.2vw,1.25rem)]">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.fast }}
              className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-[#7A5C43]"
            >
              Unser Team
            </motion.p>
            <MaskedLineReveal
              tag="h2"
              text="Unser Team"
              stagger={0.06}
              duration={kit.base}
              ease={kit.ease}
              className="max-w-[16em] text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-[#2E2A26]"
            />
            <motion.p
              initial={reduce ? false : { opacity: 0, y: "0.75rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
              className="max-w-2xl text-[length:var(--text-body)] leading-relaxed text-[#2E2A26]"
            >
              Hinter jeder sauber verlegten Fliese steht unser Team aus Woringen.
            </motion.p>
          </div>

          {/* Grid: Großes Platzhalter-Bildfeld + 3 kleinere Baustellen-Platzhalter */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {/* Großes Platzhalter-Bildfeld für Teamfoto */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
              className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-[#CFC6BA] bg-[#F5F3EF] p-8 text-center lg:col-span-2 lg:min-h-[400px]"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-4">
                {[0, 1, 2, 3].map((strip) => (
                  <div key={strip} className="border-r border-[#CFC6BA]/20 last:border-r-0" />
                ))}
              </div>
              <span className="relative z-10 font-[family-name:var(--font-label)] text-[length:var(--text-body-lg)] font-semibold uppercase tracking-wider text-[#7A5C43]">
                [TEAMFOTO FOLGT]
              </span>
            </motion.div>

            {/* 3 kleinere Platzhalter-Bildfelder für Baustellenfotos */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-1 lg:flex lg:flex-col">
              {[1, 2, 3].map((idx) => (
                <motion.div
                  key={idx}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 + idx * 0.08 }}
                  className="relative flex min-h-[120px] flex-1 items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-[#CFC6BA] bg-[#F5F3EF] p-4 text-center lg:min-h-[124px]"
                >
                  <span className="relative z-10 font-[family-name:var(--font-label)] text-[length:var(--text-small)] font-semibold uppercase tracking-wider text-[#7A5C43]">
                    [FOTO VON DER BAUSTELLE]
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Abschnitt "Karriere" & Bewerbungsformular */}
      <section aria-label="Karriere" className="bg-[#F5F3EF] py-[var(--section-space)] text-[#2E2A26]">
        <div className="mx-auto w-[var(--container)]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="flex flex-col gap-8 rounded-[var(--radius-card)] border border-[#CFC6BA] bg-[#E8E2D9] p-6 text-[#2E2A26] lg:p-12"
          >
            <div>
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.fast }}
                className="mb-2 font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-[#7A5C43]"
              >
                Karriere & Stellen
              </motion.p>
              <MaskedLineReveal
                tag="h2"
                text="Karriere"
                stagger={0.06}
                duration={kit.base}
                ease={kit.ease}
                className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-[#2E2A26]"
              />
              <p className="mt-3 max-w-2xl text-[length:var(--text-body)] leading-relaxed text-[#2E2A26]">
                Wir suchen immer neue Kolleginnen und Kollegen. Quereinsteiger sind jederzeit willkommen, und wir bilden aus.
              </p>
            </div>

            {/* Bewerbungsformular */}
            <form onSubmit={form.onSubmit} className="flex max-w-2xl flex-col gap-5">
              {form.honeypot}

              {/* Name (Pflicht) */}
              <label className="flex flex-col gap-2">
                <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-[#2E2A26]">
                  Name
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  className="w-full min-w-0 rounded-md border border-[#CFC6BA] bg-white px-4 py-2.5 text-[length:var(--text-body)] text-[#2E2A26] outline-none transition-colors focus:border-[#7A5C43] focus:ring-1 focus:ring-[#7A5C43]"
                />
              </label>

              {/* Telefon (Pflicht) */}
              <label className="flex flex-col gap-2">
                <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-[#2E2A26]">
                  Telefon
                </span>
                <input
                  name="phone"
                  type="tel"
                  required
                  className="w-full min-w-0 rounded-md border border-[#CFC6BA] bg-white px-4 py-2.5 text-[length:var(--text-body)] text-[#2E2A26] outline-none transition-colors focus:border-[#7A5C43] focus:ring-1 focus:ring-[#7A5C43]"
                />
              </label>

              {/* Gewünschte Stelle (Pflicht) */}
              <label className="flex flex-col gap-2">
                <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-[#2E2A26]">
                  Gewünschte Stelle
                </span>
                <select
                  name="position"
                  required
                  defaultValue=""
                  className="w-full min-w-0 rounded-md border border-[#CFC6BA] bg-white px-4 py-2.5 text-[length:var(--text-body)] text-[#2E2A26] outline-none transition-colors focus:border-[#7A5C43] focus:ring-1 focus:ring-[#7A5C43]"
                >
                  <option value="" disabled>Bitte wählen</option>
                  <option value="Fliesenleger / Geselle">Fliesenleger / Geselle</option>
                  <option value="Ausbildung">Ausbildung</option>
                  <option value="Quereinstieg">Quereinstieg</option>
                  <option value="Initiativbewerbung">Initiativbewerbung</option>
                </select>
              </label>

              {/* Nachricht (optional) */}
              <label className="flex flex-col gap-2">
                <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-[#2E2A26]">
                  Nachricht
                </span>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full resize-none rounded-md border border-[#CFC6BA] bg-white px-4 py-2.5 text-[length:var(--text-body)] text-[#2E2A26] outline-none transition-colors focus:border-[#7A5C43] focus:ring-1 focus:ring-[#7A5C43]"
                />
              </label>

              {/* Buttons & Status */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="btn-pair group inline-flex items-center gap-[2px] rounded-full"
                >
                  <div className="btn-secondary">
                    <span className="btn-label">
                      {form.sending ? "Wird gesendet..." : form.failed ? "Fehler beim Senden. Bitte erneut versuchen." : "Jetzt bewerben"}
                    </span>
                  </div>
                  <div className="btn-secondary size-[2.5rem] shrink-0 px-0">
                    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[0.875rem] group-hover:rotate-45 group-focus-visible:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                    </svg>
                  </div>
                </button>

                <a
                  href="tel:+4983319632757"
                  className="btn-secondary inline-flex items-center gap-2 rounded-full"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>Einfach anrufen: 08331 9632757</span>
                </a>

                {form.sent && (
                  <p role="status" className="w-full text-[length:var(--text-small)] font-medium text-[#2E2A26]">
                    Vielen Dank! Wir melden uns schnellstmöglich bei Ihnen.
                  </p>
                )}
              </div>

              {/* Datenschutzhinweis */}
              <p className="pt-1 text-[length:var(--text-small)] leading-relaxed text-[#2E2A26]/80">
                Ihre Angaben werden nur zur Bearbeitung Ihrer Bewerbung verwendet.{" "}
                <Link to="/datenschutz" className="text-[#7A5C43] underline transition-colors hover:text-[#5E4532]">
                  Mehr in der Datenschutzerklärung.
                </Link>
              </p>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
