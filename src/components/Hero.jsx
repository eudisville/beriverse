import { useState } from "react";
import "./Hero.css";

export default function Hero() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={`hero ${paused ? "is-paused" : ""}`}>
      {/* Contenu texte */}
      <div className="hero__content">
        <h1 className="hero__title">
          <span>Innover</span>
          <span>en toute confiance</span>
        </h1>
        <p className="hero__text">
          Donner aux organisations les moyens d'innover, de se transformer et de libérer leur potentiel 
          grâce à la technologie, en toute confiance.
        </p>
      </div>

      {/* Visuel circulaire (sans image tant qu'aucune source n'est fournie) */}
      <figure className="hero__visual" aria-hidden="true">
        <div className="hero__placeholder" />
      </figure>

      {/* Pause animation */}
      <button
        type="button"
        className="hero__pause"
        aria-label={paused ? "Reprendre l’animation" : "Mettre en pause l’animation"}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? (
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="M2 1l9 5-9 5z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <rect x="2" y="1" width="3" height="10" rx="0.5" fill="currentColor" />
            <rect x="7" y="1" width="3" height="10" rx="0.5" fill="currentColor" />
          </svg>
        )}
      </button>
    </section>
  );
}