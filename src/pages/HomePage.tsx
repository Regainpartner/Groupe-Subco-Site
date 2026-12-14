import HeroCabinWindow from "@/components/sections/hero/HeroCabinWindow";
import FeaturesJetFlyby from "@/components/sections/features/FeaturesJetFlyby";
import FeaturesLiquidGlassCarousel from "@/components/sections/features/FeaturesLiquidGlassCarousel";
import AboutScrollLitStats from "@/components/sections/about/AboutScrollLitStats";
import FeaturesPlanWipe from "@/components/sections/features/FeaturesPlanWipe";
import ProductFleetBentoCards from "@/components/sections/product/ProductFleetBentoCards";
import StatementVideoDepthStats from "@/components/sections/statement/StatementVideoDepthStats";
import FeaturesSupportPhotoCards from "@/components/sections/features/FeaturesSupportPhotoCards";
import ContactOvalSkyForm from "@/components/sections/contact/ContactOvalSkyForm";
import LoaderGradientMaskWipe from "@/components/loaders/LoaderGradientMaskWipe";
import SkyIntro from "@/components/kit/SkyIntro";
import { lazy, Suspense } from "react";
import { isLite } from "@/lib/lite";

// Fond animé en 3D (lignes topographiques + petits avions) : desktop seulement.
// Sur cellulaire, les sections gardent leur couleur de fond normale et
// la librairie 3D n'est même pas téléchargée.
const FlightChartBackdrop = lazy(() => import("@/components/kit/FlightChartBackdrop"));

export default function HomePage() {
  return (
    <>
      <LoaderGradientMaskWipe
        brand="SUBCO"
        tagline="VALORISATION D'IMMEUBLES LOCATIFS"
      />

      <SkyIntro
        skySrc="https://storage.googleapis.com/webild/default/templates/private-jets/sky.jpg"
        cloudsSrc="https://storage.googleapis.com/webild/default/templates/private-jets/clouds.webp"
      >

        <div id="hero" data-webild-section="HeroCabinWindow" data-webild-section-id="HeroCabinWindow-1" data-section="hero">
          <HeroCabinWindow
            title="VOYEZ AU-DELÀ DES MURS "
            titleEnd="VISEZ PLUS HAUT. "
            subtitle="Optimisation
d’immeubles 
locatifs"
            description="Analysez vos immeubles, maximisez vos subventions et vos points SCHL, puis coordonnez le projet."
            scrollLabel="DÉFILER"
            scrollNote="POUR DÉCOUVRIR LA DÉMARCHE"
            imageSrc="https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797136054463-rnl7h5ei.png"
            imageAlt="Salon d’un logement avec une grande fenêtre sur le ciel"
            shadeSrc="https://storage.googleapis.com/webild/default/templates/private-jets/shade.webp"
          />
        </div>

        <div id="flight" data-webild-section="FeaturesJetFlyby" data-webild-section-id="FeaturesJetFlyby-1" data-section="features">
          <FeaturesJetFlyby
            sloganLine1="ENSEMBLE, CRÉONS AUJOURD’HUI "
            sloganLine2="LA VALEUR DE DEMAIN"
          />
        </div>

        <div id="carousel" data-webild-section="FeaturesLiquidGlassCarousel" data-webild-section-id="FeaturesLiquidGlassCarousel-1" data-section="features">
          <FeaturesLiquidGlassCarousel />
        </div>

        <div id="about" data-webild-section="AboutScrollLitStats" data-webild-section-id="AboutScrollLitStats-1" data-section="about">
          <AboutScrollLitStats
            label="À propos de Subco"
            description="SUBCO, UNE DIVISION DE MAPLESTONE, BÂTIT DES RELATIONS À LONG TERME AVEC LES PROPRIÉTAIRES DE MULTILOGEMENTS EN FAISANT MONTER LA VALEUR DE LEURS IMMEUBLES."
            stats={[
              {
                value: "4",
                label: "Stratégies pour faire monter la valeur"
              },
              {
                value: "8",
                label: "Partenaires qui nous font confiance"
              },
              {
                value: "10 À 350",
                unit: "portes",
                label: "Les immeubles qu'on accompagne"
              }
            ]}
            primaryButton={{
              text: "Découvrir notre démarche",
              href: "#fleet"
            }}
          />
        </div>

      </SkyIntro>

      {!isLite && (
        <Suspense fallback={null}>
          <FlightChartBackdrop />
        </Suspense>
      )}

      <div id="cabin" data-webild-section="FeaturesPlanWipe" data-webild-section-id="FeaturesPlanWipe-1" data-section="features" data-bg="--sky-1,--sky-3,--background,--background" data-bg-edge="hard" data-nav-tone="light">
        <FeaturesPlanWipe
          titleStart="CHAQUE PORTE"
          titleEnd="COMPTE"
          subtitle="OPTIMISATION COMPLÈTE"
          brand="Subco"
          model="La démarche"
          specBrand="Logement type"
          specModel="4½"
          description="On part de votre immeuble tel qu'il est aujourd'hui. On analyse chaque logement, on trouve où se cache la valeur, puis on met en place les stratégies pour aller la chercher."
          specs={[
            {
              label: "Chauffage",
              value: "Haute efficacité"
            },
            {
              label: "Climatisation",
              value: "Incluse"
            },
            {
              label: "Consommation",
              value: "À la baisse"
            },
            {
              label: "Subventions",
              value: "Admissibilité"
            },
            {
              label: "Financement",
              value: "Points SCHL"
            },
            {
              label: "Valeur",
              value: "À la hausse"
            }
          ]}
          cabinLabel="Le logement type"
          cabin={[
            {
              label: "Chambres",
              value: "2"
            },
            {
              label: "Salle de bain",
              value: "1"
            },
            {
              label: "Pièces",
              value: "4½"
            }
          ]}
          asideTitle="Valorisation immobilière"
          asideLabel="Un seul interlocuteur"
          asideDescription="Analyse énergétique, subventions, points SCHL, coordination des travaux : tout ce qui fait monter la valeur de votre immeuble passe par une seule équipe."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797195539239-2eol1nsu.png"
          imageAlt="Building facade view"
          planSrc="https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797195539241-p0vm1x66.png"
          planAlt="Apartment floor plan"
          items={[
            {
              number: "01",
              note: "Diagnostic",
              title: "Analyse du bâtiment",
              description: "On fait le portrait complet de votre immeuble : consommation, équipements, financement. Vous savez exactement où se cache la valeur.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797203775304-pvi5rd5y.png",
              imageAlt: "Coworkers at office with architecture plans and a computer"
            },
            {
              number: "02",
              note: "Aides",
              title: "Subventions",
              description: "On repère les programmes en efficacité énergétique auxquels votre immeuble a droit, et on vous accompagne dans les demandes.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797203793612-40euu5u0.png",
              imageAlt: "Building pattern"
            },
            {
              number: "03",
              note: "SCHL",
              title: "Points APH Select",
              description: "On vise les points d'optimisation du programme APH Select de la SCHL. Plus de points, de meilleures conditions de financement.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797205661649-0zjes0io.png",
              imageAlt: "Front view people working together"
            },
            {
              number: "04",
              note: "Travaux",
              title: "Systèmes haute efficacité",
              description: "Des thermopompes haute efficacité admissibles aux subventions, installées par des entrepreneurs qualifiés. On coordonne, vous voyez la valeur monter.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797205940945-8iwk3hs3.png",
              imageAlt: "Close up feet getting warm near heater"
            }
          ]}
        />
      </div>

      <div id="fleet" data-webild-section="ProductFleetBentoCards" data-webild-section-id="ProductFleetBentoCards-1" data-section="product" data-bg="--deep">
        <ProductFleetBentoCards
          label="Les immeubles"
          count="06 profils"
          title="Trouvez votre profil"
          description="Un immeuble de 10 portes ou un portefeuille complet : la démarche s'adapte à votre réalité. Trouvez votre profil et parlons de votre immeuble."
          items={[
            {
              title: "Portefeuilles",
              tag: "Plusieurs immeubles",
              description: "Une stratégie d'ensemble pour tout votre portefeuille.",
              meta: "Analyse immeuble par immeuble · Un seul interlocuteur",
              linkText: "Parlons de votre portefeuille",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797204736503-sx2r8gx2.png",
              imageAlt: "Exterior of building residential area",
              focus: "48% 50%",
              href: "#contact"
            },
            {
              title: "100 à 250 portes",
              tag: "Grand immeuble",
              description: "Là où chaque optimisation pèse le plus.",
              meta: "Subventions · Points SCHL · Haute efficacité",
              linkText: "Parlons de votre immeuble",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797204607572-gb6lzh0d.png",
              imageAlt: "Businessman in a white helmet near solar battery",
              focus: "58% 50%",
              href: "#contact"
            },
            {
              title: "50 à 99 portes",
              tag: "Moyen-grand",
              description: "Un plan clair, logement par logement.",
              meta: "Subventions · Points SCHL · Haute efficacité",
              linkText: "Parlons de votre immeuble",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797204869546-cdbcp904.png",
              imageAlt: "Man using a smartphone in his automated home",
              focus: "46% 50%",
              href: "#contact"
            },
            {
              title: "25 à 49 portes",
              tag: "Moyen",
              description: "On coordonne, vous suivez les résultats.",
              meta: "Subventions · Points SCHL · Haute efficacité",
              linkText: "Parlons de votre immeuble",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797204979455-5vu5i04g.png",
              imageAlt: "Businesswoman siting in front of laptop looking at blueprint at office",
              focus: "55% 50%",
              href: "#contact"
            },
            {
              title: "10 à 24 portes",
              tag: "Petit multilogement",
              description: "La même démarche, adaptée à votre taille.",
              meta: "Subventions · Points SCHL · Haute efficacité",
              linkText: "Parlons de votre immeuble",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797205049334-lj7gom32.png",
              imageAlt: "Couch with a cushion",
              focus: "40% 50%",
              href: "#contact"
            },
            {
              title: "Gestionnaires",
              tag: "Gestion immobilière",
              description: "Vous gérez pour des propriétaires ? On travaille avec vous.",
              meta: "Un partenaire pour tous vos immeubles",
              linkText: "Parlons de vos immeubles",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797205149193-ujspusdu.png",
              imageAlt: "Gestion d'immeubles locatifs",
              focus: "62% 50%",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="reach" data-webild-section="StatementVideoDepthStats" data-webild-section-id="StatementVideoDepthStats-1" data-section="statement">
        <StatementVideoDepthStats
          label="Le résultat"
          title="1,6 M$+"
          description="De valeur ajoutée au portefeuille de GFI Capital."
          stats={[
            {
              label: "Société mère",
              value: "Maplestone"
            },
            {
              label: "Territoire",
              value: "Québec"
            },
            {
              label: "Interlocuteur",
              value: "Un seul"
            }
          ]}
          videoSrc="https://videos.pexels.com/video-files/34824043/14763485_1280_720_25fps.mp4"
          hevcSrc="https://storage.googleapis.com/webild/default/templates/private-jets/reach-hevc.mp4"
          posterSrc="https://storage.googleapis.com/webild/default/templates/private-jets/reach-poster.jpg"
        />
      </div>

      <div id="support" data-webild-section="FeaturesSupportPhotoCards" data-webild-section-id="FeaturesSupportPhotoCards-1" data-section="features" data-bg="--background" data-bg-edge="hard" data-nav-tone="light">
        <FeaturesSupportPhotoCards
          label="Notre équipe"
          note="Une division de Maplestone"
          title="Derrière chaque Relation"
          description="Une équipe serrée, un seul interlocuteur. Vous parlez directement aux gens qui analysent votre immeuble, bâtissent votre stratégie et suivent les résultats."
          items={[
            {
              tag: "[RÔLE]",
              title: "Marc-André Pilon",
              description: "Direction et stratégie",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797208289927-lvbbsgjt.png",
              imageAlt: "Marc-André Pilon - Direction et stratégie",
              focus: "50% 40%"
            },
            {
              tag: "[RÔLE]",
              title: "Jacob Fradette",
              description: "Relations avec les partenaires",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797208318320-lmmt00m2.png",
              imageAlt: "Jacob Fradette - Relations avec les partenaires",
              focus: "72% 50%"
            },
            {
              tag: "[RÔLE]",
              title: "Jean-Sebastien Bergeron",
              description: "Financement et points SCHL",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797207517283-4dbzevvk.png",
              imageAlt: "Jean-Sebastien Bergeron - Financement et points SCHL",
              focus: "45% 50%"
            },
            {
              tag: "[RÔLE]",
              title: "Benjamin Bourdeau",
              description: "Direction",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797208371489-c7ggyyhs.png",
              imageAlt: "Benjamin Bourdeau - Direction",
              focus: "50% 60%"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactOvalSkyForm" data-webild-section-id="ContactOvalSkyForm-1" data-section="contact" data-bg="--background" data-bg-edge="hard" data-nav-tone="light">
        <ContactOvalSkyForm
          label="Nous joindre"
          title="Parlons de votre immeuble"
          description="Parlez-nous un peu de votre immeuble. Un membre de notre équipe vous rappelle personnellement, en toute confidentialité."
          nameLabel="Nom complet"
          emailLabel="Courriel"
          fromLabel="Téléphone"
          toLabel="Nombre de portes"
          buttonText="Envoyer ma demande"
          skySrc="https://storage.googleapis.com/webild/default/templates/private-jets/sky.jpg"
          cloudsSrc="https://storage.googleapis.com/webild/default/templates/private-jets/clouds.webp"
        />
      </div>
    </>
  );
}
