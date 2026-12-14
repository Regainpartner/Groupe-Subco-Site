import { Outlet } from "react-router-dom";
import NavbarRisingLogo from "@/components/navbars/NavbarRisingLogo";
import FooterMarkColumnsBar from "@/components/sections/footer/FooterMarkColumnsBar";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-night text-deep-foreground">
      <header data-webild-section="Header">
        <NavbarRisingLogo
          brand="subco"
          links={[
            {
              text: "À PROPOS",
              href: "#about"
            },
            {
              text: "DÉMARCHE",
              href: "#fleet"
            },
            {
              text: "PARTENAIRES",
              href: "#cabin"
            }
          ]}
          sideLinks={[
            {
              text: "QUÉBEC, CANADA",
              href: "#contact"
            },
            {
              text: "NOUS JOINDRE",
              href: "#contact"
            }
          ]}
          button={{
            text: "PRENDRE RENDEZ-VOUS",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterMarkColumnsBar
          brand="SUBCO"
          columns={[
            {
              title: "Profils",
              items: [
                {
                  text: "Portefeuilles",
                  href: "#fleet"
                },
                {
                  text: "100 à 250 portes",
                  href: "#fleet"
                },
                {
                  text: "50 à 99 portes",
                  href: "#fleet"
                },
                {
                  text: "25 à 49 portes",
                  href: "#fleet"
                },
                {
                  text: "10 à 24 portes",
                  href: "#fleet"
                },
                {
                  text: "Gestionnaires",
                  href: "#fleet"
                }
              ]
            },
            {
              title: "Subco",
              items: [
                {
                  text: "À propos",
                  href: "#support"
                },
                {
                  text: "Notre équipe",
                  href: "#support"
                },
                {
                  text: "Notre démarche",
                  href: "#support"
                },
                {
                  text: "Partenaires",
                  href: "#support"
                },
                {
                  text: "Stratégies",
                  href: "#support"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  text: "Québec, Canada",
                  href: "#contact"
                },
                {
                  text: "Nous joindre",
                  href: "#contact"
                }
              ]
            }
          ]}
          legal="© SUBCO"
          credit="Design by Webild"
        />
      </footer>
    </div>
  );
}
