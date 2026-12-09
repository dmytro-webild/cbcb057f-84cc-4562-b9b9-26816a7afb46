import Reveal from "@/components/kit/Reveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";

export default function DatenschutzPage() {
  return (
    <div className="py-[var(--section-space)] bg-[#F5F3EF] min-h-[70vh] text-[#2E2A26]">
      <div className="w-[var(--container)] mx-auto">
        <Reveal variant="fade" delay={0.1}>
          <div className="mb-8 flex flex-col items-start gap-4">
            <HydraArrowPill text="Zurück zur Startseite" href="/" tone="deep" />
            <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-[#2E2A26]">
              Datenschutzerklärung
            </h1>
          </div>
        </Reveal>

        <Reveal variant="up" delay={0.2}>
          <div className="rounded-[var(--radius-card)] bg-[#E8E2D9] border border-[#CFC6BA] p-6 lg:p-10 text-[#2E2A26]">
            <p className="text-[length:var(--text-body)] text-[#2E2A26] font-medium leading-relaxed">
              [DATENSCHUTZERKLÄRUNG HIER EINFÜGEN]
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
