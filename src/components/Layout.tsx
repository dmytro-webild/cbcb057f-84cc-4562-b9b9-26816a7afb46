import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Knauer Natursteine und Fliesen"
          navItems={[
            {
              name: "Natursteine",
              href: "/#services"
            },
            {
              name: "Großformatfliesen",
              href: "/#about"
            },
            {
              name: "Terrassen & Fliesen",
              href: "/#services"
            },
            {
              name: "Team & Karriere",
              href: "/team-karriere"
            },
            {
              name: "Bewertungen",
              href: "/#testimonial"
            }
          ]}
          primaryButton={{
            text: "Projekt anfragen",
            href: "tel:+4983319632757"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterLimeWordmark
          description="Ihr Fachbetrieb für Natursteine, Großformatfliesen und Terrassenbeläge in Woringen im Unterallgäu. Professionelle Beratung und saubere Verlegung."
          primaryButton={{
            text: "Jetzt anrufen",
            href: "tel:+4983319632757"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Startseite",
                  href: "/"
                },
                {
                  text: "Natursteine",
                  href: "/#services"
                },
                {
                  text: "Großformatfliesen",
                  href: "/#about"
                },
                {
                  text: "Terrassenbeläge",
                  href: "/#services"
                },
                {
                  text: "Fliesen",
                  href: "/#services"
                },
                {
                  text: "Team & Karriere",
                  href: "/team-karriere"
                },
                {
                  text: "Kontakt",
                  href: "/team-karriere"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  text: "Zeller Straße 43a, 87789 Woringen",
                  href: "/team-karriere"
                },
                {
                  text: "Telefon: 08331 9632757",
                  href: "tel:+4983319632757"
                },
                {
                  text: "Mobil: 0177 3290427",
                  href: "tel:01773290427"
                },
                {
                  text: "info@natursteine-knauer.de",
                  href: "mailto:info@natursteine-knauer.de"
                },
                {
                  text: "Bürozeiten: Mo–Do 8:30–12:30 Uhr",
                  href: "/team-karriere"
                }
              ]
            },
            {
              title: "Rechtliches",
              links: [
                {
                  text: "Impressum",
                  href: "/impressum"
                },
                {
                  text: "Datenschutz",
                  href: "/datenschutz"
                }
              ]
            }
          ]}
          copyright="© 2026 Knauer Natursteine und Fliesen"
        />
      </footer>
    </div>
  );
}
