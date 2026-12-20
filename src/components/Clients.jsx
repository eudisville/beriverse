import { useState } from "react";
import Afribank from "../assets/afribank.png";
import Genyab from "../assets/Genyab.jpg";
import Sogis from "../assets/sogis.png";
import CIV from "../assets/civ.png";
import Elencia from "../assets/elencia.jpg";
import "./Clients.css";

/* Dépose les vrais logos (fournis par les clients) dans /public/logos/ */
const CLIENTS = [
  { name: "Afribank", src: Afribank },
  { name: "Genyab", src: Genyab },
  { name: "Sogis", src: Sogis },
  { name: "CIV", src: CIV },
  { name: "Elencia", src: Elencia },
];

function Logo({ name, src }) {
  const [failed, setFailed] = useState(false);

  return (
    <li className="clients__item">
      {failed ? (
        <span className="clients__fallback">{name}</span>
      ) : (
        <img src={src} alt={name} loading="lazy" onError={() => setFailed(true)} />
      )}
    </li>
  );
}

export default function Clients({ logos = CLIENTS }) {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="clients__inner">
        <h2 className="clients__title" id="clients-title">
          De nombreuses entreprises et organisations 
          <br />
          font confiance à Beriverse
        </h2>

        <ul className="clients__list">
          {logos.map((l) => (
            <Logo key={l.name} {...l} />
          ))}
        </ul>
      </div>
    </section>
  );
}