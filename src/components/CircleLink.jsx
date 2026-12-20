import "./CircleLink.css";

export default function CircleLink({ href, children }) {
  return (
    <a className="circle-link" href={href}>
      <span className="circle-link__icon" aria-hidden="true">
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
      <span className="circle-link__label">{children}</span>
    </a>
  );
}
