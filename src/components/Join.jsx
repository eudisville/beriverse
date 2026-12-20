import CircleLink from "./CircleLink";
import WOM from "../assets/wom.jpg";
import "./Join.css";

export default function Join({
  image = WOM,
  imageAlt = "L’équipe Bleu réunie dans les locaux de l’entreprise",
}) {
  return (
    <section className="join" id="nous-rejoindre" aria-labelledby="join-title">
      <div className="join__inner">
        <div className="join__head">
          <h2 className="join__title" id="join-title">
            Envie de rejoindre l’aventure ?
          </h2>

          <div className="join__row">
            <p className="join__text">
              Rejoignez une équipe passionnée et engagée, et prenez part à la construction de solutions 
              technologiques innovantes qui contribuent à transformer les entreprises et à façonner le monde de demain.
            </p>
            <CircleLink href="#offres">Nous rejoindre</CircleLink>
          </div>
        </div>

        <figure className="join__photo">
          <img src={image} alt={imageAlt} loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
