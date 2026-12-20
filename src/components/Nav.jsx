import { useState } from "react";
import Logotype from "../assets/Logo.png";
import "./Nav.css";

const LINKS = [
  { label: "Qui sommes-nous ?", href: "#qui-sommes-nous" },
  { label: "Services", href: "/services" },
  { label: "Programmes RSE", href: "/rse" },
  { label: "Actualités", href: "#actualites" },
  { label: "Nous contacter", href: "#contact" },
];

function Logo() {
  return (
    <a className="nav__logo" href="/" aria-label="Beriverse — accueil">
      <img src={Logotype} alt="Logo de Beriverse" />
    </a>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav__inner">
        <Logo />

        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="nav-links"
          className={`nav__links ${open ? "is-open" : ""}`}
          aria-label="Navigation principale"
        >
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
