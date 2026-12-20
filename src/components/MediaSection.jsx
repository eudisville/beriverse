import CircleLink from "./CircleLink";
import "./MediaSection.css";

/**
 * Section « image + texte » réutilisable.
 *
 * Props
 * - image          chemin ou import de l'image
 * - imageAlt       texte alternatif ("" si purement décorative)
 * - imagePosition  object-position de l'image (ex. "center", "70% 30%")
 * - title          titre (texte ou JSX)
 * - paragraphs     tableau de paragraphes : chaînes ou JSX (pour mettre des liens)
 * - cta            { label, href } optionnel : ajoute le bouton rond
 * - reverse        true : image à droite
 * - tone           "sand" (défaut) | "white" | "blue"
 * - id             ancre de la section
 */
export default function MediaSection({
  image,
  imageAlt = "",
  imagePosition = "center",
  title,
  paragraphs = [],
  cta,
  reverse = false,
  tone = "sand",
  id,
}) {
  return (
    <section
      id={id}
      className={`media media--${tone} ${reverse ? "media--reverse" : ""}`}
    >
      <div className="media__inner">
        <figure className="media__figure">
          <img
            src={image}
            alt={imageAlt}
            style={{ objectPosition: imagePosition }}
            loading="lazy"
          />
        </figure>

        <div className="media__content">
          <h2 className="media__title">{title}</h2>

          <div className="media__text">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {cta && (
            <div className="media__cta">
              <CircleLink href={cta.href}>{cta.label}</CircleLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
