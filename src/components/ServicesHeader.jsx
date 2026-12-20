import "./ServicesHeader.css";

export default function ServicesHeader({
  year = 2027,
  downloadHref = "/documents/services-azure.pdf",
}) {
  return (
    <section className="svc-header" aria-labelledby="svc-header-title">
      <div className="svc-header__inner">
        <p className="svc-header__eyebrow">Catalogue de services Beriverse</p>

        <h1 className="svc-header__title" id="svc-header-title">
          L'innovation au service de vos idées, de vos projets et de votre performance
        </h1>

        <a className="svc-header__download" href={downloadHref} download>
          <span className="svc-header__download-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path
                d="M12 4v10m0 0l-4-4m4 4l4-4M5 14v4a1 1 0 001 1h12a1 1 0 001-1v-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>Télécharger la liste des services {year}</span>
        </a>
      </div>
    </section>
  );
}
