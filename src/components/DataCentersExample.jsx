import MediaSection from "./MediaSection";
import serveurs from "../assets/datacenter.jpg"; // ← ton image

/* Exemple : la section de la capture, avec des liens dans les paragraphes. */
export default function DataCentersExample() {
  return (
    <MediaSection
      id="centres-de-donnees"
      image={serveurs}
      imageAlt="Baie de serveurs avec câbles réseau turquoise"
      title="Nos centres de données vertueux au cœur de la stratégie"
      paragraphs={[
        "Nos centres de données sont localisés sur des sites ayant obtenu des certifications de management environnemental (ISO 14001/14040) et de gestion des énergies (ISO 50001).",
        <>
          Nos partenaires hébergeurs sont signataires du{" "}
          <a href="https://www.climateneutraldatacentre.net" target="_blank" rel="noreferrer">
            Climate Neutral Data Center Pact
          </a>
          , du{" "}
          <a href="https://e3p.jrc.ec.europa.eu" target="_blank" rel="noreferrer">
            European Code of Conduct for Data Center
          </a>{" "}
          et de{" "}
          <a href="https://planet-tech.care" target="_blank" rel="noreferrer">
            Planet Tech’Care
          </a>
          .
        </>,
        "Nos centres de données s’appuient à 100% sur des énergies renouvelables, et incluent des systèmes de refroidissement innovants. Ils sont performants énergétiquement, comme l’indique leur PUE Design à 1,3.",
      ]}
    />
  );
}

/* Variante : autre page, image à droite, fond blanc, avec bouton.
<MediaSection
  tone="white"
  reverse
  image={autreImage}
  title="Un autre titre"
  paragraphs={["Un paragraphe.", "Un deuxième."]}
  cta={{ label: "En savoir plus", href: "/ecosysteme" }}
/>
*/
