import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="Knauer Natursteine und Fliesen"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Fliesen und Naturstein aus dem Unterallgäu"
          description="Ihr Fachbetrieb für Naturstein, große Fliesen und Terrassenbeläge in Woringen. Wir beraten Sie persönlich."
          primaryButton={{
            text: "Projekt anfragen",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/cobble-stone-road-background_1252-1005.jpg"
          imageAlt="stone paving detail"
          introDelay={1.7}
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Handwerk für Haus und Garten"
          linkText="Mehr erfahren"
          items={[
            {
              title: "Naturstein & Podeste",
              description: "Präzise Verarbeitung für langlebige Eingangspodeste.",
              facts: [
                "Beratung mit Spezialwerkzeug",
                "Maßanfertigung nach Wunsch",
                "Langlebige Podeste"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/natural-sandstone-paving-slabs-selective-focus-natural-natural-stone-interior-renovation-arrangement-sidewalks-roads_166373-1949.jpg",
              imageAlt: "Natural sandstone paving slabs, selective focus. Natural natural stone for interior and renovation. Arrangement of sidewalks and roads",
              href: "#contact"
            },
            {
              title: "Großformat Fliesen",
              description: "Moderne Großformatfliesen für ruhige und weite Räume.",
              facts: [
                "Große Raumwirkung",
                "Fugenarme Optik",
                "Präziser Schnitt"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/ai-generated-modern-styled-entryway_23-2150692205.jpg",
              imageAlt: "Ai generated of modern styled entryway",
              href: "#about"
            },
            {
              title: "Terrassen Beläge",
              description: "Wetterfeste Beläge von der Planung bis zur Verlegung.",
              facts: [
                "Wetterfeste Steine",
                "Saubere Verlegung",
                "Dauerhafte Beläge"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-minimal-bicycle-outdoor_23-2151877881.jpg",
              imageAlt: "Close up on minimal bicycle outdoor",
              href: "#contact"
            },
            {
              title: "Fliesen & Bäder",
              description: "Hochwertige Wand- und Bodenfliesen für Ihr Badezimmer.",
              facts: [
                "Bodenebene Duschen",
                "Formen und Farben",
                "Wand und Boden"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/bangkok-thailand-august-12-2016-beautiful-luxury-bathroom_1203-2726.jpg",
              imageAlt: "BANGKOK, THAILAND - AUGUST 12 2016: Beautiful luxury bathroom in",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Großformatfliesen"
          title="Großformatige Fliesen verleihen Ihren Räumen eine ruhige Atmosphäre mit minimalem Fugenbild für ein modernes Raumgefühl."
          button={{
            text: "Projekt anfragen",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/stone-floor-texture_1194-9031.jpg"
          imageAlt="stone floor texture"
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Team & Karriere"
          description="Wir suchen immer neue Kolleginnen und Kollegen. Quereinsteiger sind jederzeit willkommen, und wir bilden aus."
          submitText="Jetzt bewerben"
          successText="Vielen Dank! Wir melden uns schnellstmöglich bei Ihnen."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/texture-close-up-concrete-wall_23-2148198832.jpg",
              imageAlt: "natural stone slab texture"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/tiler-working-renovation-apartment_23-2149278631.jpg",
              imageAlt: "Tiler working on renovation of apartment"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-bathroom-green-glossy-tiles-minimalist-interior_169016-68857.jpg",
              imageAlt: "Modern bathroom green glossy tiles minimalist interior"
            }
          ]}
          sendingText="Wird gesendet..."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
          labels={{
            name: "Name",
            phone: "Telefon (Pflicht)",
            position: "Gewünschte Stelle",
            message: "Nachricht"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="4,6 von 5 Sternen bei Google"
          description="Wir danken unseren Kunden im Unterallgäu für das Vertrauen."
          items={[
            {
              name: "Armin U.",
              role: "Google-Bewertung",
              quote: "Sehr kompetente, freundliche Beratung! Das Eingangs-Podest wurde sauber und schnell verlegt. Nur zu empfehlen!",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-young-man-gesturing-isolated_176474-43943.jpg",
              imageAlt: "Close up on young man gesturing isolated"
            },
            {
              name: "Bettina F.",
              role: "Google-Bewertung",
              quote: "Freundlich, unkompliziert, kompetente Beratung und saubere Arbeit. Wir sind mit dem Eingangs-Podest sehr zufrieden.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-tuxedo-with-bouquet-smiling_1153-2587.jpg",
              imageAlt: "Man in tuxedo with bouquet smiling"
            },
            {
              name: "Silvio S.",
              role: "Google-Bewertung",
              quote: "Perfekte Beratung und tolle Umsetzung, kann ich nur empfehlen.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-smiling-handsome-european-man-with-his-dog-cafe-guy-pets-his-golden-retriever-while-working-outdoors-coffee-shop_1258-314316.jpg",
              imageAlt: "Close up portrait of smiling handsome european man with his dog in a cafe Guy pets his golden retriever while working outdoors in coffee shop"
            },
            {
              name: "Jan Hoffmann",
              role: "Google-Bewertung",
              quote: "Sehr gute Arbeit und ein ausgesprochen freundlicher Kontakt.",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-young-businessman-walking-near-business-center_171337-19784.jpg",
              imageAlt: "young businessman walking"
            },
            {
              name: "Miriam Fischer",
              role: "Google-Bewertung",
              quote: "Gute Arbeit und verlässliche Abwicklung, absolut zu empfehlen.",
              imageSrc: "https://img.b2bpic.net/free-photo/blond-woman-using-tablet-wall_23-2148095799.jpg",
              imageAlt: "Blond woman using tablet at wall"
            }
          ]}
        />
      </div>
    </>
  );
}
