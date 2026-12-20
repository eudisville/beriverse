import "./About.css";

export default function About() {
  return (
    <section className="about" id="qui-sommes-nous" aria-labelledby="about-text">
      <div className="about__inner">
        <p className="about__text" id="about-text">
          <a href="#beriverse">Beriverse</a> est une entreprise de services technologiques 
          et de développement des compétences. Nous proposons une gamme intégrée de 
          services couvrant le développement de solutions numériques, l'intelligence 
          artificielle & la Data, la cybersécurité, la formation professionnelle et 
          les services créatifs visuels. Nous accompagnons les entreprises et les 
          particuliers dans leurs ambitions de transformation, de performance et d'innovation.
        </p>

        <a className="about__cta" href="#qui-sommes-nous-details">
          <span className="about__cta-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path
                d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="about__cta-label">Qui sommes-nous ?</span>
        </a>
      </div>
    </section>
  );
}
