import logoNoir from "../assets/Noir Logo.png";
import "./Footer.css";

const COL_1 = [
  { label: "Qui sommes-nous ?", href: "#qui-sommes-nous" },
  { label: "Services", href: "#services" },
  { label: "Engagements RSE", href: "#rse" },
  { label: "Emplois & Stages", href: "#rse" },
  { label: "Portfolio", href: "#rse" },
];

const COL_2 = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/beriverse" },
  { label: "Instagram", href: "https://www.instagram.com/myberiverse" },
  { label: "Facebook", href: "https://www.facebook.com/beriverse" },
  { label: "TikTok", href: "https://www.tiktok.com/@beriverse.inc" },
  { label: "Email", href: "mailto:hello@beriverse.fr" },
];

const LEGAL = [
  { label: "Brochure de Presentation", href: "#mentions-legales" },
  { label: "Plan du site", href: "#plan-du-site" },
];

function LinkList({ items, label }) {
  return (
    <nav aria-label={label}>
      <ul className="footer__list">
        {items.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__inner">
        <div className="footer__brand">
          <a href="/" aria-label="Beriverse — accueil">
            <img className="footer__logo" src={logoNoir} alt="Beriverse" />
          </a>
        </div>

        <LinkList items={COL_1} label="Le site" />
        <LinkList items={COL_2} label="Liens utiles" />

        <ul className="footer__legal">
          {LEGAL.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>© Beriverse, {new Date().getFullYear()}. Tous droits réservés.</li>
        </ul>
      </div>
    </footer>
  );
}
