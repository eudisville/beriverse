import CircleLink from "./CircleLink";
// import SecurityDiagram from "./SecurityDiagram";
import "./Services.css";

export default function Services({ title, button, href, image }) {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="services__inner">
        <div className="services__content">
          <h2 className="services__title" id="services-title">
            <br />
            {title}
            <br />
          </h2>
          <CircleLink href={href}>{button}</CircleLink>
        </div>

        <div className="services__visual">
          <img src={image} alt="Services IT" />
        </div>
      </div>
    </section>
  );
}