import Reveal from "@/components/kit/Reveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";

export default function ImpressumPage() {
  return (
    <div className="py-[var(--section-space)] bg-[#F5F3EF] min-h-[70vh] text-[#2E2A26]">
      <div className="w-[var(--container)] mx-auto">
        <Reveal variant="fade" delay={0.1}>
          <div className="mb-8 flex flex-col items-start gap-4">
            <HydraArrowPill text="Zurück zur Startseite" href="/" tone="deep" />
            <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-[#2E2A26]">
              Impressum
            </h1>
            <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-[#7A5C43]">
              Angaben gemäß § 5 DDG
            </p>
          </div>
        </Reveal>

        <Reveal variant="up" delay={0.2}>
          <div className="rounded-[var(--radius-card)] bg-[#E8E2D9] border border-[#CFC6BA] p-6 lg:p-10 flex flex-col gap-6 text-[#2E2A26]">
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] [font-weight:var(--heading-weight)] tracking-[var(--heading-tracking)] text-[#2E2A26] mb-2">
                Anbieter
              </h2>
              <p className="text-[length:var(--text-body)] font-medium text-[#2E2A26]">
                Knauer Natursteine und Fliesen
              </p>
              <p className="text-[length:var(--text-small)] text-[#4A4540] mt-1">
                Inhaber: Walter Knauer
              </p>
              <p className="text-[length:var(--text-small)] text-[#4A4540] mt-1">
                Zeller Straße 43a<br />
                87789 Woringen
              </p>
            </div>

            <hr className="border-[#CFC6BA]" />

            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] [font-weight:var(--heading-weight)] tracking-[var(--heading-tracking)] text-[#2E2A26] mb-2">
                Kontakt
              </h2>
              <p className="text-[length:var(--text-small)] text-[#4A4540]">
                Telefon:{" "}
                <a href="tel:083319632757" className="text-[#7A5C43] underline transition-colors hover:text-[#5E4532]">
                  08331 9632757
                </a>
              </p>
              <p className="text-[length:var(--text-small)] text-[#4A4540] mt-1">
                E-Mail:{" "}
                <a href="mailto:info@natursteine-knauer.de" className="text-[#7A5C43] underline transition-colors hover:text-[#5E4532]">
                  info@natursteine-knauer.de
                </a>
              </p>
            </div>

            <hr className="border-[#CFC6BA]" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <span className="block font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-[#7A5C43]">
                  Rechtsform
                </span>
                <span className="text-[length:var(--text-small)] text-[#2E2A26] font-medium mt-1 block">
                  [EINTRAGEN]
                </span>
              </div>
              <div>
                <span className="block font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-[#7A5C43]">
                  USt-IdNr.
                </span>
                <span className="text-[length:var(--text-small)] text-[#2E2A26] font-medium mt-1 block">
                  [EINTRAGEN]
                </span>
              </div>
              <div>
                <span className="block font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-[#7A5C43]">
                  Handwerkskammer
                </span>
                <span className="text-[length:var(--text-small)] text-[#2E2A26] font-medium mt-1 block">
                  [EINTRAGEN]
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
