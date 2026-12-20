import CircleLink from "./CircleLink";
import "./News.css";

export default function News() {
  return (
    <section className="news" id="actualites" aria-labelledby="news-title">
      <div className="news__inner">
        <h2 className="news__title" id="news-title">
          Suivez toute
          <br />
          l’actualité de Beriverse
        </h2>

        <div className="news__side">
          <p className="news__text">
            Suivez nos actualités sur{" "}
            <a href="https://www.linkedin.com/company/beriverse" target="_blank" rel="noreferrer">
              LinkedIn
            </a>{" "}
            et restez connectés à nos initiatives, nos projets et aux 
            opportunités que nous développons pour accompagner la transformation numérique.
          </p>
          <CircleLink href="#restez-informe">Restez informé</CircleLink>
        </div>
      </div>
    </section>
  );
}
