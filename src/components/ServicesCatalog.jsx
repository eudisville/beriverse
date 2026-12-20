import { useState } from "react";
import "./ServicesCatalog.css";

/* À remplacer par le catalogue réel (descriptions et services disponibles). */

const CATEGORIES = [
  {
    id: "formations",
    title: "Formations",
    description:
      "Développez vos compétences et maîtrisez les technologies d'aujourd'hui grâce à des formations pratiques, des masterclasses et des programmes professionnels adaptés à vos objectifs.",
    services: [
      "Formations Entreprises",
      "Formations Particuliers"
    ],
  },
  {
    id: "developpement",
    title: "Développement de Solutions",
    description:
      "Concevez et déployez des solutions numériques adaptées à vos besoins pour digitaliser vos activités, optimiser vos opérations et accélérer vos processus métier.",
    services: [
      "Développement de Logiciels",
      "Développement Mobiles",
      "Sites web & plateformes digitales",
      "Automatisation des processus",
    ],
  },
  {
    id: "business-intelligence",
    title: "Business Intelligence & Intégration",
    description:
      "Transformez vos données en informations stratégiques grâce à des solutions d'analyse, de visualisation et de pilotage de la performance.",
    services: [
      "Business Intelligence",
      "Data Analytics",
      "Tableaux de bord",
      "Reporting & automatisation",
      "Analyse de données",
    ],
  },
  {
    id: "cybersecurite",
    title: "Cybersécurité",
    description:
      "Renforcez la sécurité de votre environnement numérique grâce à des approches adaptées à vos infrastructures, vos données et vos enjeux opérationnels.",
    services: [
      "Audit de sécurité",
      "Évaluation des vulnérabilités",
      "Sécurité des infrastructures",
      "Protection des données",
      "Gestion des risques cyber",
      "Conseil en cybersécurité",
    ],
  },
  {
    id: "creative-studio",
    title: "Creative Studio",
    description:
      "Donnez vie à vos idées et développez votre présence digitale grâce à la création visuelle, au design et à la production de contenus.",
    services: [
      "Identité visuelle & branding",
      "Design graphique",
      "UI/UX Design",
      "Création de contenus",
      "Production audiovisuelle",
    ],
  },
  {
    id: "conseil",
    title: "Conseil",
    description:
      "Identifiez vos opportunités de transformation et bénéficiez d'un accompagnement stratégique pour intégrer les technologies et améliorer la performance de votre organisation.",
    services: [
      "Conseil en transformation digitale",
      "Stratégie technologique",
      "Conseil en intelligence artificielle",
      "Digitalisation des processus métier",
      "Audit & diagnostic numérique",
      "Accompagnement à l'innovation",
      "Stratégie digitale",
      "Conseil en organisation",
    ],
  },
];


const PREVIEW_COUNT = 5;

function Chevron() {
  return (
    <svg className="catalog__chevron" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M6 9l6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Item({ category, isOpen, onToggle }) {
  const [showAll, setShowAll] = useState(false);
  const { id, title, description, services } = category;
  const hasMore = services.length > PREVIEW_COUNT;
  const visible = showAll || !hasMore ? services : services.slice(0, PREVIEW_COUNT);

  return (
    <div className={`catalog__item ${isOpen ? "is-open" : ""}`}>
      <h2 className="catalog__heading">
        <button
          type="button"
          className="catalog__trigger"
          aria-expanded={isOpen}
          aria-controls={`panel-${id}`}
          id={`trigger-${id}`}
          onClick={onToggle}
        >
          <span className="catalog__name">{title}</span>
          <Chevron />
        </button>
      </h2>

      <div
        className="catalog__panel"
        id={`panel-${id}`}
        role="region"
        aria-labelledby={`trigger-${id}`}
      >
        <div className="catalog__panel-inner">
          <p className="catalog__desc">{description}</p>

          <ul className="catalog__services">
            {visible.map((s) => (
              <li key={s}>{s}</li>
            ))}
            {hasMore && (
              <li className="catalog__more">
                {!showAll && <span aria-hidden="true">… </span>}
                <button type="button" onClick={() => setShowAll((v) => !v)}>
                  {showAll ? " voir moins" : " voir tout"}
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function ServicesCatalog() {
  const [openId, setOpenId] = useState(CATEGORIES[0].id);
  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  const half = Math.ceil(CATEGORIES.length / 2);
  const columns = [CATEGORIES.slice(0, half), CATEGORIES.slice(half)];

  return (
    <section className="catalog" aria-label="Catalogue des services">
      <div className="catalog__inner">
        {columns.map((col, i) => (
          <div className="catalog__col" key={i}>
            {col.map((c) => (
              <Item
                key={c.id}
                category={c}
                isOpen={openId === c.id}
                onToggle={() => toggle(c.id)}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
