import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import Media, { MotionMedia } from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Photo = { imageSrc: string; imageAlt?: string };

type ContactColumnWindowProps = {
  title?: string;
  description?: string;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  images?: Photo[];
  ariaLabel?: string;
  labels?: { name?: string; phone?: string; position?: string; message?: string };
  className?: string;
};

const defaults: Photo[] = [
  { imageSrc: "https://images.pexels.com/photos/4254168/pexels-photo-4254168.jpeg?auto=compress&cs=tinysrgb&w=1400", imageAlt: "Engineer checking a solar array" },
  { imageSrc: "https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1400", imageAlt: "Wind turbine on a green hill" },
];

const ContactColumnWindow = ({
  title = "Team & Karriere",
  description = "Wir suchen immer neue Kolleginnen und Kollegen. Quereinsteiger sind jederzeit willkommen, und wir bilden aus.",
  submitText = "Jetzt bewerben",
  successText = "Vielen Dank! Wir melden uns schnellstmöglich bei Ihnen.",
  sendingText = "Wird gesendet...",
  errorText = "Fehler beim Senden. Bitte erneut versuchen.",
  images = defaults,
  ariaLabel,
  labels = {
    name: "Name",
    phone: "Telefon (Pflicht)",
    position: "Gewünschte Stelle",
    message: "Nachricht",
  },
  className,
}: ContactColumnWindowProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const windowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(windowRef, { once: true, amount: 0.15 });
  const form = useSiteForm();
  const [slide, setSlide] = useState({ current: 0, previous: -1, round: 0 });
  const { scrollYProgress } = useScroll({ target: windowRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const count = images.length;

  useEffect(() => {
    if (!inView || reduce || count < 2) return;
    const id = window.setInterval(() => setSlide((s) => ({ current: (s.current + 1) % count, previous: s.current, round: s.round + 1 })), 4000);
    return () => window.clearInterval(id);
  }, [inView, reduce, count]);

  const current = images[slide.current] ?? images[0];
  const previous = slide.previous >= 0 ? images[slide.previous] : undefined;
  const imgReady = useImageReady(windowRef, inView);
  const play = (inView && imgReady) || Boolean(reduce);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-[#E8E2D9] py-[var(--section-space)] text-[#2E2A26]", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col">
          <MaskedLineReveal tag="h2" text={title} className="text-balance text-[length:var(--text-h2)] leading-[1.1] text-[#2E2A26]" />
          {description && (
            <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-[#2E2A26]">
              {description}
            </p>
          )}

          <motion.form
            onSubmit={form.onSubmit}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
            className="mt-[clamp(1.5rem,3vw,3rem)] flex flex-col gap-5"
          >
            {form.honeypot}

            {/* Name (Pflicht) */}
            <label className="flex flex-col gap-2">
              <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-[#2E2A26]">
                {labels?.name ?? "Name"}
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
                {labels?.phone ?? "Telefon"}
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
                {labels?.position ?? "Gewünschte Stelle"}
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
                {labels?.message ?? "Nachricht"}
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
                  <span className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</span>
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

              {form.sent && <p role="status" className="w-full text-[length:var(--text-small)] font-medium text-[#2E2A26]">{successText}</p>}
            </div>

            {/* Privacy note */}
            <p className="text-[length:var(--text-small)] leading-relaxed text-[#2E2A26]/80">
              Ihre Angaben werden nur zur Bearbeitung Ihrer Bewerbung verwendet.{" "}
              <Link to="/datenschutz" className="text-[#7A5C43] underline transition-colors hover:text-[#5E4532]">
                Mehr in der Datenschutzerklärung.
              </Link>
            </p>
          </motion.form>
        </div>

        <div ref={windowRef} className="relative h-[26rem] overflow-hidden rounded-[var(--radius-image)] lg:h-auto lg:min-h-[32rem]">
          <motion.div style={{ y: reduce ? 0 : drift }} className="absolute inset-x-0 -top-[6%] h-[112%]">
            {previous && <Media src={previous.imageSrc} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />}
            <div key={slide.round} role="img" aria-label={current.imageAlt ?? ""} className="absolute inset-0">
              {[0, 1, 2, 3].map((strip) => (
                <motion.div
                  key={strip}
                  initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={play ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
                  transition={{ duration: kit.slow, ease: kit.easeInOut, delay: strip * 0.07 }}
                  style={{ left: `${strip * 25}%` }}
                  className="absolute inset-y-0 w-[25.2%] overflow-hidden"
                >
                  <MotionMedia
                    src={current.imageSrc}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    initial={reduce ? false : { scale: 1.08 }}
                    animate={play ? { scale: 1 } : undefined}
                    transition={{ duration: kit.slow, ease: kit.ease }}
                    style={{ left: `${-strip * 100}%` }}
                    className="absolute top-0 h-full w-[400%] max-w-none object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
          {[1, 2, 3].map((line) => (
            <motion.div
              key={line}
              aria-hidden="true"
              initial={reduce ? false : { scaleY: 0 }}
              animate={play ? { scaleY: 1 } : undefined}
              transition={{ duration: kit.slow, ease: kit.easeInOut, delay: 0.3 + line * 0.07 }}
              style={{ left: `${line * 25}%` }}
              className="absolute inset-y-0 w-px origin-top bg-white/25"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactColumnWindow;
